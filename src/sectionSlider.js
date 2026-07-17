const INTERACTIVE_SELECTOR = 'a, button, input, select, textarea, label, [role="button"]';
const WHEEL_THRESHOLD = 32;
const TOUCH_THRESHOLD = 32;

export function initSectionSlider({ duration = 950 } = {}) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const root = document.documentElement;
  const track = document.querySelector('.invitation-flow');
  const sections = track ? [...track.querySelectorAll('.paper')] : [];

  if (!track || sections.length < 2) return () => {};

  let activeIndex = 0;
  let isAnimating = false;
  let animationTimer = 0;
  let wheelDelta = 0;
  let wheelNavigated = false;
  let wheelResetTimer = 0;
  let orientationTimer = 0;
  let lockedWidth = window.innerWidth;
  let touchState = null;

  const isModalOpen = () => root.classList.contains('questionnaire-open');
  const isInteractiveTarget = (target) =>
    target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));
  const getVisibleHeight = () => window.visualViewport?.height || window.innerHeight;
  const getActiveSection = () => sections[activeIndex];
  const getSectionOffset = (index) => sections[index].offsetTop;

  const getRenderedTrackOffset = () => {
    const transform = window.getComputedStyle(track).transform;
    if (!transform || transform === 'none') return getSectionOffset(activeIndex);

    const Matrix = window.DOMMatrixReadOnly || window.WebKitCSSMatrix;
    if (Matrix) return -new Matrix(transform).m42;

    const values = transform.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi)?.map(Number) || [];
    return -(values.length === 16 ? values[13] : values[5] || 0);
  };

  const canScrollInside = (section, direction) => {
    if (!section.classList.contains('slider-free-section')) return false;

    if (direction > 0) {
      return section.scrollTop + section.clientHeight < section.scrollHeight - 2;
    }

    return section.scrollTop > 2;
  };

  const setTrackOffset = (offset, animate) => {
    track.style.transition = animate
      ? `transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`
      : 'none';
    track.style.transform = `translate3d(0, ${-offset}px, 0)`;
  };

  const finishAnimation = () => {
    window.clearTimeout(animationTimer);
    isAnimating = false;
    root.classList.remove('slider-animating');
    track.style.transition = 'none';
  };

  const interruptAnimation = () => {
    const offset = getRenderedTrackOffset();
    finishAnimation();
    setTrackOffset(offset, false);
    return offset;
  };

  const goTo = (nextIndex, animate = true) => {
    const targetIndex = Math.max(0, Math.min(nextIndex, sections.length - 1));
    const destination = getSectionOffset(targetIndex);

    window.clearTimeout(animationTimer);
    activeIndex = targetIndex;
    isAnimating = animate;
    root.classList.toggle('slider-animating', animate);
    setTrackOffset(destination, animate);

    if (animate) {
      animationTimer = window.setTimeout(finishAnimation, duration + 40);
    }
  };

  const setVirtualViewportHeight = () => {
    const height = Math.round(getVisibleHeight());

    if (height > 0) {
      root.style.setProperty('--virtual-viewport-height', `${height}px`);
    }
  };

  const relayoutAfterOrientationChange = () => {
    window.clearTimeout(orientationTimer);
    orientationTimer = window.setTimeout(() => {
      setVirtualViewportHeight();
      lockedWidth = window.innerWidth;
      goTo(activeIndex, false);
    }, 350);
  };

  const resetWheelGesture = () => {
    wheelDelta = 0;
    wheelNavigated = false;
  };

  const handleWheel = (event) => {
    window.clearTimeout(wheelResetTimer);
    wheelResetTimer = window.setTimeout(resetWheelGesture, 180);

    if (isModalOpen()) return;

    const direction = event.deltaY > 0 ? 1 : -1;
    if (canScrollInside(getActiveSection(), direction)) return;

    event.preventDefault();

    if (isAnimating || wheelNavigated) return;

    wheelDelta += event.deltaY;
    if (Math.abs(wheelDelta) < WHEEL_THRESHOLD) return;

    wheelNavigated = true;
    goTo(activeIndex + (wheelDelta > 0 ? 1 : -1));
  };

  const handleTouchStart = (event) => {
    if (
      isModalOpen() ||
      event.touches.length !== 1 ||
      isInteractiveTarget(event.target)
    ) {
      touchState = null;
      return;
    }

    const baseOffset = isAnimating
      ? interruptAnimation()
      : getSectionOffset(activeIndex);

    touchState = {
      startY: event.touches[0].clientY,
      currentY: event.touches[0].clientY,
      baseOffset,
      isControlled: false,
    };
  };

  const handleTouchMove = (event) => {
    if (isAnimating && !isModalOpen()) {
      event.preventDefault();
      return;
    }

    if (!touchState || event.touches.length !== 1) return;

    touchState.currentY = event.touches[0].clientY;
    const distance = touchState.startY - touchState.currentY;
    if (Math.abs(distance) < 6) return;

    const direction = distance > 0 ? 1 : -1;
    if (!touchState.isControlled && canScrollInside(getActiveSection(), direction)) {
      touchState.startY = touchState.currentY;
      touchState.baseOffset = getSectionOffset(activeIndex);
      return;
    }

    touchState.isControlled = true;
    event.preventDefault();

    const isAtFirst = activeIndex === 0 && direction < 0;
    const isAtLast = activeIndex === sections.length - 1 && direction > 0;
    const resistance = isAtFirst || isAtLast ? 0.12 : 0.42;
    setTrackOffset(touchState.baseOffset + distance * resistance, false);
  };

  const finishTouch = () => {
    if (!touchState) return;

    const distance = touchState.startY - touchState.currentY;
    const shouldNavigate = touchState.isControlled && Math.abs(distance) >= TOUCH_THRESHOLD;

    if (shouldNavigate) {
      goTo(activeIndex + (distance > 0 ? 1 : -1));
    } else if (touchState.isControlled) {
      goTo(activeIndex);
    }

    touchState = null;
  };

  const handleKeyDown = (event) => {
    if (isModalOpen() || isInteractiveTarget(event.target) || isAnimating) return;

    const directionByKey = {
      ArrowDown: 1,
      PageDown: 1,
      ' ': event.shiftKey ? -1 : 1,
      ArrowUp: -1,
      PageUp: -1,
    };
    const direction = directionByKey[event.key];
    if (!direction) return;

    const activeSection = getActiveSection();
    if (canScrollInside(activeSection, direction)) {
      activeSection.scrollBy({ top: direction * activeSection.clientHeight * 0.7, behavior: 'smooth' });
      return;
    }

    event.preventDefault();
    goTo(activeIndex + direction);
  };

  const handleResize = () => {
    if (Math.abs(window.innerWidth - lockedWidth) > 80) relayoutAfterOrientationChange();
  };

  setVirtualViewportHeight();
  root.classList.add('virtual-slider-active');
  window.scrollTo(0, 0);
  goTo(0, false);

  window.addEventListener('wheel', handleWheel, { passive: false });
  window.addEventListener('touchstart', handleTouchStart, { passive: true });
  window.addEventListener('touchmove', handleTouchMove, { passive: false });
  window.addEventListener('touchend', finishTouch, { passive: true });
  window.addEventListener('touchcancel', finishTouch, { passive: true });
  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('orientationchange', relayoutAfterOrientationChange);
  window.addEventListener('resize', handleResize);

  return () => {
    window.clearTimeout(animationTimer);
    window.clearTimeout(wheelResetTimer);
    window.clearTimeout(orientationTimer);
    root.classList.remove('virtual-slider-active', 'slider-animating');
    root.style.removeProperty('--virtual-viewport-height');
    track.style.removeProperty('transition');
    track.style.removeProperty('transform');
    window.removeEventListener('wheel', handleWheel);
    window.removeEventListener('touchstart', handleTouchStart);
    window.removeEventListener('touchmove', handleTouchMove);
    window.removeEventListener('touchend', finishTouch);
    window.removeEventListener('touchcancel', finishTouch);
    window.removeEventListener('keydown', handleKeyDown);
    window.removeEventListener('orientationchange', relayoutAfterOrientationChange);
    window.removeEventListener('resize', handleResize);
  };
}
