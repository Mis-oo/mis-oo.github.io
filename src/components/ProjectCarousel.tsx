import { useCallback, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';

import type { ProjectImage } from '../data/portfolio';
import { Icon } from './Icon';

interface ProjectCarouselProps {
  images: ProjectImage[];
  label: string;
  /** Card only: open the project when the image is tapped without dragging. */
  onOpen?: () => void;
}

interface Gesture {
  id: number;
  x: number;
  y: number;
  axis: 'x' | 'y' | null;
}

export function ProjectCarousel({ images, label, onOpen }: ProjectCarouselProps) {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);

  const count = images.length;
  const multiple = count > 1;
  const clampedIndex = Math.min(index, count - 1);

  const goTo = useCallback(
    (next: number) => {
      setIndex(Math.max(0, Math.min(count - 1, next)));
    },
    [count],
  );

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!multiple || event.button !== 0) return;
    // Let the dots and arrows handle their own clicks.
    if ((event.target as HTMLElement).closest('button')) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, axis: null };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const active = gesture.current;
    if (!active || active.id !== event.pointerId) return;

    const dx = event.clientX - active.x;
    const dy = event.clientY - active.y;

    if (!active.axis) {
      if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
      active.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (active.axis === 'y') {
        // Vertical gesture: leave the page scroll alone.
        gesture.current = null;
        return;
      }
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }

    const atStart = clampedIndex === 0 && dx > 0;
    const atEnd = clampedIndex === count - 1 && dx < 0;
    setDrag(atStart || atEnd ? dx * 0.3 : dx);
  };

  const finishGesture = (event: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const active = gesture.current;
    if (!active || active.id !== event.pointerId) return;
    gesture.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (active.axis === 'x') {
      setDragging(false);
      const width = stageRef.current?.offsetWidth ?? 320;
      const threshold = Math.min(80, Math.max(36, width * 0.14));
      if (!cancelled) {
        if (drag <= -threshold) goTo(clampedIndex + 1);
        else if (drag >= threshold) goTo(clampedIndex - 1);
      }
      setDrag(0);
      return;
    }

    if (!cancelled && active.axis === null && onOpen) onOpen();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!multiple) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(clampedIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(clampedIndex + 1);
    }
  };

  return (
    <div
      className={`project-carousel ${multiple ? 'is-draggable' : ''} ${
        dragging ? 'is-dragging' : ''
      }`.trim()}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${label} figures`}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={stageRef}
        className="project-carousel__stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(event) => finishGesture(event)}
        onPointerCancel={(event) => finishGesture(event, true)}
      >
        <div
          className="project-carousel__track"
          style={{ transform: `translate3d(calc(${-clampedIndex * 100}% + ${drag}px), 0, 0)` }}
        >
          {images.map((image, i) => (
            <div
              key={image.src}
              className="project-carousel__slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== clampedIndex}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {multiple && (
          <>
            <span className="project-carousel__count" aria-hidden="true">
              {clampedIndex + 1}/{count}
            </span>

            <button
              type="button"
              className="project-carousel__arrow project-carousel__arrow--prev"
              onClick={() => goTo(clampedIndex - 1)}
              disabled={clampedIndex === 0}
              aria-label="Previous image"
            >
              <Icon name="arrow-right" size={16} />
            </button>
            <button
              type="button"
              className="project-carousel__arrow project-carousel__arrow--next"
              onClick={() => goTo(clampedIndex + 1)}
              disabled={clampedIndex === count - 1}
              aria-label="Next image"
            >
              <Icon name="arrow-right" size={16} />
            </button>

            <div className="project-carousel__dots" role="group" aria-label="Image navigation">
              {images.map((image, i) => (
                <button
                  key={image.src}
                  type="button"
                  className={`project-carousel__dot ${i === clampedIndex ? 'is-active' : ''}`.trim()}
                  onClick={() => goTo(i)}
                  aria-label={`Show image ${i + 1} of ${count}`}
                  aria-current={i === clampedIndex ? 'true' : undefined}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
