import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageSlide {
  src: string;
  caption: string;
}

interface ImageSliderProps {
  images: ImageSlide[];
  className?: string;
}

export const ImageSlider: React.FC<ImageSliderProps> = ({ images, className = '' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  if (!images || images.length === 0) return null;

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const handleDotClick = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  return (
    <div className={`slider-container ${className}`}>
      <div className="slider-wrapper" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="slider-slides" style={{ position: 'relative', width: '100%', height: '100%' }}>
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              className="slide active"
            >
              <img 
                src={images[currentIndex].src} 
                alt={images[currentIndex].caption}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div className="slide-caption">
                {images[currentIndex].caption}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <button 
          className="slider-btn prev-btn" 
          onClick={handlePrev}
          aria-label="Hình ảnh trước"
          style={{ zIndex: 10 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
              strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"></path>
          </svg>
        </button>
        <button 
          className="slider-btn next-btn" 
          onClick={handleNext}
          aria-label="Hình ảnh sau"
          style={{ zIndex: 10 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
              strokeLinejoin="round">
              <path d="m9 18 6-6-6-6"></path>
          </svg>
        </button>

        {/* Dots Navigation */}
        <div className="slider-dots" style={{ zIndex: 10 }}>
          {images.map((_, index) => (
            <span 
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={(e) => handleDotClick(index, e)}
              data-slide={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
