import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { IconCamera, IconArrow, IconArrowLeft } from './Icons';
import { engagementSlides, ourStory, ourStoryTitle } from '../weddingData';

export default function Slideshow() {
  const [index, setIndex] = useState(0);
  const total = engagementSlides.length;

  useEffect(() => {
    if (total < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 4500);
    return () => window.clearInterval(id);
  }, [total]);

  // Fetch the neighbouring photos while the current one is on screen, so the
  // next slide is already in cache when it swaps in and there's no blank
  // moment. Covers the arrows in both directions too.
  useEffect(() => {
    if (total < 2) return;
    const neighbours = [
      engagementSlides[(index + 1) % total],
      engagementSlides[(index - 1 + total) % total],
    ];
    for (const neighbour of neighbours) {
      if (neighbour?.photoSrc) {
        const preload = new Image();
        preload.src = neighbour.photoSrc;
      }
    }
  }, [index, total]);

  const goTo = (i: number) => setIndex(((i % total) + total) % total);
  const slide = engagementSlides[index];

  return (
    <section className="section section--cream" id="story">
      <div className="section-inner" style={{ textAlign: 'center' }}>
        <Reveal>
          <span className="eyebrow">Our Story</span>
          <h2 className="section-title" style={{ margin: '0 auto 1.4rem' }}>
            {ourStoryTitle}
          </h2>
          {ourStory.map((paragraph) => (
            <p className="story-text" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </Reveal>

        {slide && (
          <Reveal>
            <div className="slideshow">
              <div className="slideshow-frame">
                {slide.photoSrc ? (
                  <img src={slide.photoSrc} alt={slide.caption} decoding="async" />
                ) : (
                  <div className="slideshow-placeholder">
                    <IconCamera />
                    <span>Engagement photo — add yours in weddingData.ts</span>
                  </div>
                )}
                <div className="slideshow-caption">{slide.caption}</div>
              </div>

              <div className="slideshow-nav">
                <button
                  className="slideshow-arrow"
                  onClick={() => goTo(index - 1)}
                  aria-label="Previous photo"
                >
                  <IconArrowLeft />
                </button>

                <div className="slideshow-dots">
                  {engagementSlides.map((_, i) => (
                    <button
                      key={i}
                      className={i === index ? 'active' : ''}
                      onClick={() => goTo(i)}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  className="slideshow-arrow"
                  onClick={() => goTo(index + 1)}
                  aria-label="Next photo"
                >
                  <IconArrow />
                </button>
              </div>
            </div>
          </Reveal>
        )}

      </div>
    </section>
  );
}
