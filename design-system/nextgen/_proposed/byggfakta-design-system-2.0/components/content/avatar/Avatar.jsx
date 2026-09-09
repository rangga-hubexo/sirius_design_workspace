import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-avatar-css', `
.hbx-avatar{position:relative;display:flex;flex-shrink:0;align-items:center;justify-content:center;overflow:hidden;box-sizing:border-box}
.hbx-avatar-img{width:100%;height:100%;object-fit:cover;display:block}
.hbx-avatar-fallback{display:flex;width:100%;height:100%;align-items:center;justify-content:center;border-radius:inherit;background:transparent;font:var(--type-caption-medium);color:inherit}
.hbx-avatar-group{display:flex}
.hbx-avatar-group>.hbx-avatar{margin-left:-8px;box-shadow:0 0 0 2px var(--background)}
.hbx-avatar-group>.hbx-avatar:first-child{margin-left:0}
`);

const SIZE_PX = { '2xl': 80, xl: 64, large: 48, medium: 40, regular: 32, small: 24, xs: 16 };
const RADIUS_VAR = { full: 'var(--radius-full)', large: 'var(--radius-lg)', medium: 'var(--radius-md)', small: 'var(--radius-sm)', squared: '0' };
const BG_VAR = { placeholder: 'var(--placeholder)', muted: 'var(--muted)', info: 'var(--info)' };
// Fallback text inherits from the wrapper so `background` alone sets a legible pair.
const FG_VAR = { placeholder: 'var(--foreground)', muted: 'var(--foreground)', info: 'var(--info-foreground)' };

const AvatarCtx = React.createContext(null);

function Avatar({ size = 'large', borderRadius = 'full', background = 'muted', border, className, style, children, ...props }) {
  const [status, setStatus] = React.useState('idle');
  const px = SIZE_PX[size] || SIZE_PX.large;
  return (
    <AvatarCtx.Provider value={{ status, setStatus }}>
      <span
        data-slot="avatar"
        className={cx('hbx-avatar', className)}
        style={{ width: px, height: px, borderRadius: RADIUS_VAR[borderRadius] || RADIUS_VAR.full, background: BG_VAR[background] || BG_VAR.muted, color: FG_VAR[background] || FG_VAR.muted, border: border === 'outline' ? '1px solid var(--border)' : undefined, ...style }}
        {...props}
      >
        {children}
      </span>
    </AvatarCtx.Provider>
  );
}

function AvatarImage({ src, alt = '', className, style, onLoad, onError, ...props }) {
  const ctx = React.useContext(AvatarCtx);
  if (!src) return null;
  return (
    <img
      src={src}
      alt={alt}
      className={cx('hbx-avatar-img', className)}
      style={{ display: ctx && ctx.status === 'error' ? 'none' : 'block', ...style }}
      onLoad={(e) => { ctx && ctx.setStatus('loaded'); onLoad && onLoad(e); }}
      onError={(e) => { ctx && ctx.setStatus('error'); onError && onError(e); }}
      {...props}
    />
  );
}

function AvatarFallback({ className, style, children, ...props }) {
  const ctx = React.useContext(AvatarCtx);
  if (ctx && ctx.status === 'loaded') return null;
  return <span className={cx('hbx-avatar-fallback', className)} style={style} {...props}>{children}</span>;
}

function AvatarGroup({ className, style, children, ...props }) {
  return <div data-slot="avatar-group" className={cx('hbx-avatar-group', className)} style={style} {...props}>{children}</div>;
}

Avatar.Image = AvatarImage;
Avatar.Fallback = AvatarFallback;
Avatar.Group = AvatarGroup;

export { Avatar };
