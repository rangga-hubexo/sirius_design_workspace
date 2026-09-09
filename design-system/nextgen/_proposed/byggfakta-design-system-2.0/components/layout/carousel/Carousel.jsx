import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Button } from '../../core/button/Button.jsx';

injectCSS('hbx-carousel-css', `
.hbx-carousel{position:relative}
.hbx-carousel-content{overflow:hidden}
.hbx-carousel-track{display:flex;list-style:none;margin:0;padding:0;overflow:auto;scroll-behavior:smooth;scrollbar-width:none;cursor:grab}
.hbx-carousel-track::-webkit-scrollbar{display:none}
.hbx-carousel-track--horizontal{flex-direction:row;scroll-snap-type:x mandatory;gap:16px}
.hbx-carousel-track--vertical{flex-direction:column;scroll-snap-type:y mandatory;gap:16px}
.hbx-carousel-item{min-width:0;flex-shrink:0;flex-grow:0;flex-basis:100%;scroll-snap-align:start}
.hbx-carousel-controls{margin-top:20px;display:flex;justify-content:flex-end;gap:10px}
`);

const CarouselCtx = React.createContext(null);
function useCarousel() {
  const ctx = React.useContext(CarouselCtx);
  if (!ctx) throw new Error('Carousel.* must be used within <Carousel>');
  return ctx;
}

function ChevronLeftIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>; }
function ChevronRightIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>; }
function ChevronUpIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>; }
function ChevronDownIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>; }

function Carousel({ orientation = 'horizontal', fadeEdges = false, className, style, children, ...props }) {
  const trackRef = React.useRef(null);
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  const updateScrollState = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    if (orientation === 'horizontal') {
      setCanScrollPrev(el.scrollLeft > 2);
      setCanScrollNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
    } else {
      setCanScrollPrev(el.scrollTop > 2);
      setCanScrollNext(el.scrollTop < el.scrollHeight - el.clientHeight - 2);
    }
  }, [orientation]);

  React.useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => { el.removeEventListener('scroll', updateScrollState); window.removeEventListener('resize', updateScrollState); };
  }, [updateScrollState, children]);

  const scrollByStep = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    if (orientation === 'horizontal') el.scrollBy({ left: dir * el.clientWidth, behavior: 'smooth' });
    else el.scrollBy({ top: dir * el.clientHeight, behavior: 'smooth' });
  };
  const scrollPrev = () => scrollByStep(-1);
  const scrollNext = () => scrollByStep(1);

  const handleKeyDown = (e) => {
    const prevKey = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
    const nextKey = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
    if (e.key === prevKey) { e.preventDefault(); scrollPrev(); }
    else if (e.key === nextKey) { e.preventDefault(); scrollNext(); }
  };

  return (
    <CarouselCtx.Provider value={{ trackRef, orientation, fadeEdges, canScrollPrev, canScrollNext, scrollPrev, scrollNext }}>
      <div role="region" aria-roledescription="carousel" data-slot="carousel" className={cx('hbx-carousel', className)} style={style} onKeyDownCapture={handleKeyDown} {...props}>
        {children}
      </div>
    </CarouselCtx.Provider>
  );
}

function CarouselContent({ className, style, children, ...props }) {
  const { trackRef, orientation, fadeEdges, canScrollPrev, canScrollNext } = useCarousel();
  const maskStyle = fadeEdges && orientation === 'horizontal'
    ? (canScrollPrev && canScrollNext ? 'linear-gradient(to right,transparent,black 3rem,black calc(100% - 3rem),transparent)'
      : canScrollPrev ? 'linear-gradient(to right,transparent,black 3rem,black)'
      : canScrollNext ? 'linear-gradient(to right,black,black calc(100% - 3rem),transparent)'
      : undefined)
    : undefined;
  return (
    <div className="hbx-carousel-content" style={maskStyle ? { maskImage: maskStyle, WebkitMaskImage: maskStyle } : undefined}>
      <ul ref={trackRef} data-slot="carousel-content" className={cx('hbx-carousel-track', `hbx-carousel-track--${orientation}`, className)} style={style} {...props}>{children}</ul>
    </div>
  );
}

function CarouselItem({ className, style, children, ...props }) {
  return <li role="group" aria-roledescription="slide" data-slot="carousel-item" className={cx('hbx-carousel-item', className)} style={style} {...props}>{children}</li>;
}

function CarouselPrevious({ variant = 'secondary', size = 'icon', className, style, ...props }) {
  const { scrollPrev, canScrollPrev, orientation } = useCarousel();
  return (
    <Button
      data-slot="carousel-previous" variant={variant} size={size} disabled={!canScrollPrev} onClick={scrollPrev}
      className={className} style={style} aria-label="Previous slide"
      icon={orientation === 'horizontal' ? <ChevronLeftIcon /> : <ChevronUpIcon />}
      {...props}
    />
  );
}

function CarouselNext({ variant = 'secondary', size = 'icon', className, style, ...props }) {
  const { scrollNext, canScrollNext, orientation } = useCarousel();
  return (
    <Button
      data-slot="carousel-next" variant={variant} size={size} disabled={!canScrollNext} onClick={scrollNext}
      className={className} style={style} aria-label="Next slide"
      icon={orientation === 'horizontal' ? <ChevronRightIcon /> : <ChevronDownIcon />}
      {...props}
    />
  );
}

function CarouselControls({ className, style, ...props }) {
  const { canScrollPrev, canScrollNext } = useCarousel();
  if (!canScrollPrev && !canScrollNext) return null;
  return (
    <div data-slot="carousel-controls" className={cx('hbx-carousel-controls', className)} style={style} {...props}>
      <CarouselPrevious />
      <CarouselNext />
    </div>
  );
}

Carousel.Content = CarouselContent;
Carousel.Item = CarouselItem;
Carousel.Previous = CarouselPrevious;
Carousel.Next = CarouselNext;
Carousel.Controls = CarouselControls;

export { Carousel };
