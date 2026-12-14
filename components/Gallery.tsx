
'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import './Gallery.css';

const GALLERY_ITEMS = [
  {
    id: 'g1',
    type: 'image',
    src: '/images/gallery/Bhavik%20Bouncer.jpeg',
    alt: 'Bhavik Bouncer',
  },
  {
    id: 'g2',
    type: 'image',
    src: '/images/gallery/bouncer.jpeg',
    alt: 'Professional Bouncer',
  },
  {
    id: 'g3',
    type: 'video',
    src: '/images/gallery/bouncers.mp4',
    alt: 'Bhavik Security Bouncers Video',
  },
  {
    id: 'g4',
    type: 'image',
    src: '/images/gallery/shiv%20mahapuran.jpeg',
    alt: 'Shiv Mahapuran Event Security',
  },
  {
    id: 'g5',
    type: 'image',
    src: '/images/gallery/team_temple_banner.jpg',
    alt: 'Security Team at Temple Event',
  },
  {
    id: 'g6',
    type: 'image',
    src: '/images/gallery/team_temple_clean.jpg',
    alt: 'Bhavik Security Team',
  },
];

export default function Gallery() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const items = GALLERY_ITEMS;

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + items.length) % items.length);
  };

  useEffect(() => {
    if (!isPlaying || items[current].type === 'video') return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [current, isPlaying, items.length]);

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">

        <div className="section-header">
          <h2>Our Presence</h2>

          <div className="tab-controls">
            <button className="active">
              Gallery
            </button>
          </div>
        </div>

        <div className="slideshow-wrapper">

          <div className="main-display">

            {items.map((item, index) => (
              <div
                key={item.id}
                className={`slide ${index === current ? 'active' : ''}`}
              >
                {item.type === 'video' ? (
                  <video
                    src={item.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="gallery-video"
                    onEnded={nextSlide}
                  >
                    Your browser does not support video playback.
                  </video>
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                  />
                )}
              </div>
            ))}

            <button
              className="nav-btn left"
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <ChevronLeft size={32} />
            </button>

            <button
              className="nav-btn right"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ChevronRight size={32} />
            </button>

          </div>

          <div className="slide-footer">

            <span className="counter">
              {current + 1} / {items.length}
            </span>

            <button
              className="gallery-play-btn"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}
