import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Label } from '../label/Label.jsx';

injectCSS('hbx-field-css', `
.hbx-field-set{display:flex;flex-direction:column;gap:24px;border:0;margin:0;padding:0}
.hbx-field-legend{margin-bottom:12px;font-weight:var(--font-weight-medium);color:var(--foreground);padding:0}
.hbx-field-legend--legend{font-size:16px}
.hbx-field-legend--label{font-size:14px}
.hbx-field-group{display:flex;flex-direction:column;gap:24px;width:100%}
.hbx-field{display:flex;width:100%;gap:8px}
.hbx-field[data-invalid=true]{color:var(--destructive)}
.hbx-field--vertical{flex-direction:column}
.hbx-field--horizontal{flex-direction:row;align-items:center;justify-content:space-between}
.hbx-field--responsive{flex-direction:column}
.hbx-field-content{display:flex;flex:1;flex-direction:column;gap:6px}
.hbx-field-title{display:flex;width:fit-content;align-items:center;gap:8px;font-size:14px;font-weight:var(--font-weight-medium);color:var(--foreground)}
.hbx-field-description{margin:0;font-size:14px;font-weight:var(--font-weight-normal);color:var(--muted-foreground)}
.hbx-field-error{font-size:14px;font-weight:var(--font-weight-normal);color:var(--destructive)}
.hbx-field-separator{position:relative;margin:4px 0;height:20px;font-size:14px}
.hbx-field-separator-line{position:absolute;inset:0;top:50%;height:1px;background:var(--border)}
.hbx-field-separator-content{position:relative;margin:0 auto;width:fit-content;background:var(--background);padding:0 8px;color:var(--muted-foreground)}
`);

function FieldSet({ children, style, className, ...props }) {
  return <fieldset className={cx('hbx-field-set', className)} style={style} {...props}>{children}</fieldset>;
}
function FieldLegend({ variant = 'legend', children, style, className, ...props }) {
  return <legend className={cx(`hbx-field-legend hbx-field-legend--${variant}`, className)} style={style} {...props}>{children}</legend>;
}
function FieldGroup({ children, style, className, ...props }) {
  return <div className={cx('hbx-field-group', className)} style={style} {...props}>{children}</div>;
}
function FieldRoot({ orientation = 'vertical', invalid, children, style, className, ...props }) {
  return <div role="group" data-invalid={invalid || undefined} className={cx(`hbx-field hbx-field--${orientation}`, className)} style={style} {...props}>{children}</div>;
}
function FieldContent({ children, style, className, ...props }) {
  return <div className={cx('hbx-field-content', className)} style={style} {...props}>{children}</div>;
}
function FieldTitle({ children, style, className, ...props }) {
  return <div className={cx('hbx-field-title', className)} style={style} {...props}>{children}</div>;
}
function FieldDescription({ children, style, className, ...props }) {
  return <p className={cx('hbx-field-description', className)} style={style} {...props}>{children}</p>;
}
function FieldError({ children, errors, style, className, ...props }) {
  const content = children || (errors && errors.length ? (errors.length === 1 ? (errors[0] && errors[0].message) : (
    <ul style={{ margin: 0, paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 4 }}>{errors.map((e, i) => e && e.message && <li key={i}>{e.message}</li>)}</ul>
  )) : null);
  if (!content) return null;
  return <div role="alert" className={cx('hbx-field-error', className)} style={style} {...props}>{content}</div>;
}
function FieldSeparator({ children, style, className, ...props }) {
  return (
    <div className={cx('hbx-field-separator', className)} style={style} {...props}>
      <div className="hbx-field-separator-line"></div>
      {children && <span className="hbx-field-separator-content">{children}</span>}
    </div>
  );
}

FieldRoot.Set = FieldSet;
FieldRoot.Legend = FieldLegend;
FieldRoot.Group = FieldGroup;
FieldRoot.Content = FieldContent;
FieldRoot.Label = Label;
FieldRoot.Title = FieldTitle;
FieldRoot.Description = FieldDescription;
FieldRoot.Error = FieldError;
FieldRoot.Separator = FieldSeparator;

export { FieldRoot as Field };
