import { useEffect, useRef, useState } from 'react';
import type { ComponentType, CSSProperties } from 'react';
import Reveal from './Reveal';
import { useScrollProgress } from '../hooks';
import {
  IconClock,
  IconGlass,
  IconRings,
  IconCamera,
  IconCake,
  IconMusic,
  IconSparkles,
} from './Icons';
import type { IconProps } from './Icons';
import { timeline } from '../weddingData';
import type { TimelineIcon } from '../weddingData';

const ICONS: Record<TimelineIcon, ComponentType<IconProps>> = {
  glass: IconGlass,
  rings: IconRings,
  camera: IconCamera,
  cake: IconCake,
  music: IconMusic,
  sparkles: IconSparkles,
  clock: IconClock,
};

interface Point {
  x: number;
  y: number;
}

interface Route {
  d: string;
  width: number;
  height: number;
}

/**
 * Position of an element within an ancestor, walking the offset chain.
 *
 * Deliberately not getBoundingClientRect: the cards carry a translateX while
 * they animate in, and rect measurements would include it — which would bend
 * the route towards wherever the animation happened to be mid-flight.
 */
function offsetWithin(element: HTMLElement, root: HTMLElement): Point {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = element;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

/**
 * A winding path through the stops, like a route drawn on a map.
 *
 * The stops themselves sit on one line, so a plain curve between them would
 * come out dead straight. Instead each segment's control points are pushed
 * sideways — alternating left and right — which bows the trail out between
 * one stop and the next while still arriving exactly on each marker.
 *
 * `sway` is how far it bows, in pixels.
 */
function buildRoute(points: Point[], sway: number): string {
  const [first, ...rest] = points;
  if (!first) return '';

  let d = `M ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
  let previous = first;

  rest.forEach((point, index) => {
    const bend = (point.y - previous.y) * 0.5;
    const dx = (index % 2 === 0 ? 1 : -1) * sway;
    d +=
      ` C ${(previous.x + dx).toFixed(1)} ${(previous.y + bend).toFixed(1)},` +
      ` ${(point.x + dx).toFixed(1)} ${(point.y - bend).toFixed(1)},` +
      ` ${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
    previous = point;
  });

  return d;
}

export default function Timeline() {
  // The route fills in step with the reader's scroll position.
  const [trackRef, progress] = useScrollProgress<HTMLDivElement>();
  const [route, setRoute] = useState<Route | null>(null);
  const routeRef = useRef<Route | null>(null);

  useEffect(() => {
    const container = trackRef.current;
    if (!container) return;

    const measure = () => {
      const markers = Array.from(
        container.querySelectorAll<HTMLElement>('.timeline-marker')
      );
      if (markers.length < 2) return;

      const points = markers.map((marker) => {
        const { x, y } = offsetWithin(marker, container);
        return { x: x + marker.offsetWidth / 2, y: y + marker.offsetHeight / 2 };
      });

      // Bows further on a wide screen, gently on a phone where there's no
      // room to wander.
      const sway = Math.min(container.offsetWidth * 0.07, 52);

      const next: Route = {
        d: buildRoute(points, sway),
        width: container.offsetWidth,
        height: container.offsetHeight,
      };

      // Skip the state update when nothing actually moved.
      const current = routeRef.current;
      if (
        current &&
        current.d === next.d &&
        current.width === next.width &&
        current.height === next.height
      ) {
        return;
      }
      routeRef.current = next;
      setRoute(next);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    // Web fonts landing late can change the card heights under the route.
    document.fonts?.ready.then(measure).catch(() => {});

    return () => observer.disconnect();
  }, [trackRef]);

  return (
    <section className="section section--peach" id="timeline">
      <div className="section-inner">
        <Reveal style={{ textAlign: 'center' }}>
          <span className="eyebrow">Order of the Day</span>
          <h2 className="section-title" style={{ margin: '0 auto 2.6rem' }}>
            Wedding Day Timeline
          </h2>
        </Reveal>

        <div
          className="timeline"
          ref={trackRef}
          style={{ '--progress': progress } as CSSProperties & Record<'--progress', number>}
        >
          {route && (
            <svg
              className="timeline-route"
              width={route.width}
              height={route.height}
              viewBox={`0 0 ${route.width} ${route.height}`}
              aria-hidden="true"
            >
              <defs>
                {/* Reveals the coloured dots down to the scroll position. */}
                <clipPath id="timeline-route-clip">
                  <rect x="0" y="0" width={route.width} height={route.height * progress} />
                </clipPath>
              </defs>
              <path className="route-track" d={route.d} />
              <g clipPath="url(#timeline-route-clip)">
                <path className="route-fill" d={route.d} />
              </g>
            </svg>
          )}

          {timeline.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal
                className={`timeline-item ${i % 2 === 0 ? 'is-left' : 'is-right'}`}
                key={item.time + item.title}
                style={
                  {
                    // Staggers the entrance when several are on screen at once.
                    '--i': i,
                    // The point along the route where this marker lights up.
                    '--at': (i + 0.5) / timeline.length,
                  } as CSSProperties & Record<'--i' | '--at', number>
                }
              >
                <div className="timeline-marker">
                  <Icon />
                </div>
                <div className="timeline-card">
                  <span className="timeline-time">{item.time}</span>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-detail">{item.detail}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
