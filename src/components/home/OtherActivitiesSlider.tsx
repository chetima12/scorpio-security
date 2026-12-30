'use client';

import Image from 'next/image';
import {useRef} from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';

type Activity = {
  name: string;
  description: string;
  image: string;
  alt: string;
};

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  previousLabel: string;
  nextLabel: string;
  activities: Activity[];
};

export default function OtherActivitiesSlider({
  eyebrow,
  title,
  description,
  previousLabel,
  nextLabel,
  activities
}: Props) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === 'right' ? sliderRef.current.clientWidth : -sliderRef.current.clientWidth,
      behavior: 'smooth'
    });
  };

  return (
    <section className="other-activities-section section-padding">
      <div className="container">
        <div className="other-activities-heading">
          <div>
            <div className="eyebrow dark-eyebrow">
              <span />
              {eyebrow}
            </div>
            <h2>{title}</h2>
          </div>

          <p>{description}</p>
        </div>

        <div className="other-activities-slider-wrapper">
          <div
            className="other-activities-slider"
            ref={sliderRef}
            role="region"
            aria-label={title}
            aria-roledescription="carousel"
          >
            {activities.map((activity) => (
              <article className="activity-card" key={activity.name}>
                <div className="activity-card-image-wrapper">
                  <Image
                    src={activity.image}
                    alt={activity.alt}
                    fill
                    sizes="(max-width: 600px) 85vw, (max-width: 900px) 50vw, 33vw"
                    className="activity-card-image"
                  />
                </div>

                <div className="activity-card-content">
                  <span className="activity-card-brand">SCORPIO SARL</span>
                  <h3>{activity.name}</h3>
                  <p>{activity.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="other-activities-controls">
            <button
              type="button"
              onClick={() => scroll('left')}
              aria-label={previousLabel}
            >
              <ArrowLeft size={19} />
            </button>

            <button
              type="button"
              onClick={() => scroll('right')}
              aria-label={nextLabel}
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
