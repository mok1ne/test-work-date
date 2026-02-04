import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { gsap } from 'gsap';
import { TimePeriod } from '../types';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../styles/HistoricalDates.scss';

interface HistoricalDatesProps {
  periods: TimePeriod[];
}

const HistoricalDates: React.FC<HistoricalDatesProps> = ({ periods }) => {
  const [activePeriod, setActivePeriod] = useState<number>(0);
  const [displayStartYear, setDisplayStartYear] = useState<number>(periods[0].startYear);
  const [displayEndYear, setDisplayEndYear] = useState<number>(periods[0].endYear);
  
  const circleRef = useRef<HTMLDivElement>(null);
  const startYearRef = useRef<HTMLDivElement>(null);
  const endYearRef = useRef<HTMLDivElement>(null);
  const prevPeriodRef = useRef<number>(0);

  const totalPeriods = periods.length;
  const radius = 265;
  const centerX = 265;
  const centerY = 265;

  useEffect(() => {
    const targetPeriod = periods[activePeriod];
    
    const startYearObj = { value: displayStartYear };
    const endYearObj = { value: displayEndYear };

    gsap.to(startYearObj, {
      value: targetPeriod.startYear,
      duration: 0.6,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplayStartYear(Math.round(startYearObj.value));
      },
    });

    gsap.to(endYearObj, {
      value: targetPeriod.endYear,
      duration: 0.6,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplayEndYear(Math.round(endYearObj.value));
      },
    });

    if (circleRef.current) {
      const anglePerPeriod = (2 * Math.PI) / totalPeriods;
      const rotationAngle = -activePeriod * anglePerPeriod * (180 / Math.PI);
      
      gsap.to(circleRef.current, {
        rotation: rotationAngle,
        duration: 0.8,
        ease: 'power2.inOut',
      });
    }

    prevPeriodRef.current = activePeriod;
  }, [activePeriod, periods, displayStartYear, displayEndYear, totalPeriods]);

  const handlePeriodChange = (index: number) => {
    setActivePeriod(index);
  };

  const handleNext = () => {
    setActivePeriod((prev) => (prev + 1) % totalPeriods);
  };

  const handlePrev = () => {
    setActivePeriod((prev) => (prev - 1 + totalPeriods) % totalPeriods);
  };

  const getPointPosition = (index: number) => {
    const anglePerPeriod = (2 * Math.PI) / totalPeriods;
    const startAngle = Math.PI / 2;
    const angle = startAngle + index * anglePerPeriod;
    
    const x = centerX + radius * Math.cos(angle);
    const y = centerY - radius * Math.sin(angle);
    
    return { x, y, angle };
  };

  return (
    <div className="historical-dates">
      <div className="historical-dates__container">
        <div className="historical-dates__header">
          <div className="historical-dates__border-line historical-dates__border-line--vertical"></div>
          <div className="historical-dates__border-line historical-dates__border-line--horizontal"></div>
          <h2 className="historical-dates__title">Исторические<br />даты</h2>
        </div>

        <div className="historical-dates__circle-wrapper">
          <div className="historical-dates__circle" ref={circleRef}>
            {periods.map((period, index) => {
              const { x, y, angle } = getPointPosition(index);
              const isActive = index === activePeriod;
              const counterRotation = (360 / totalPeriods) * index;

              return (
                <div
                  key={period.id}
                  className={`historical-dates__point ${
                    isActive ? 'historical-dates__point--active' : ''
                  }`}
                  style={{
                    left: `${x}px`,
                    top: `${y}px`,
                  }}
                  onClick={() => handlePeriodChange(index)}
                >
                  <div className="historical-dates__point-inner">
                    <span 
                      className="historical-dates__point-number"
                      style={{
                        transform: `rotate(${counterRotation}deg)`,
                      }}
                    >
                      {index + 1}
                    </span>
                    {isActive && (
                      <span 
                        className="historical-dates__point-label"
                        style={{
                          transform: `rotate(${counterRotation}deg)`,
                        }}
                      >
                        {period.category}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="historical-dates__years">
            <div className="historical-dates__year historical-dates__year--start" ref={startYearRef}>
              {displayStartYear}
            </div>
            <div className="historical-dates__year historical-dates__year--end" ref={endYearRef}>
              {displayEndYear}
            </div>
          </div>
        </div>

        <div className="historical-dates__navigation">
          <div className="historical-dates__counter">
            {String(activePeriod + 1).padStart(2, '0')}/{String(totalPeriods).padStart(2, '0')}
          </div>
          <div className="historical-dates__nav-buttons">
            <button
              className="historical-dates__nav-button historical-dates__nav-button--prev"
              onClick={handlePrev}
              disabled={activePeriod === 0}
              aria-label="Previous period"
            >
              <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
                <path d="M8.49988 0.500001L1.99988 7L8.49988 13.5" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </button>
            <button
              className="historical-dates__nav-button historical-dates__nav-button--next"
              onClick={handleNext}
              disabled={activePeriod === totalPeriods - 1}
              aria-label="Next period"
            >
              <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
                <path d="M1.50012 0.500001L8.00012 7L1.50012 13.5" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="historical-dates__slider">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={80}
            slidesPerView={'auto'}
            navigation={{
              prevEl: '.historical-dates__nav-button--prev',
              nextEl: '.historical-dates__nav-button--next',
            }}
            pagination={{
              el: '.historical-dates__pagination',
              clickable: true,
              bulletClass: 'historical-dates__pagination-bullet',
              bulletActiveClass: 'historical-dates__pagination-bullet--active',
            }}
            breakpoints={{
              320: {
                slidesPerView: 1.5,
                spaceBetween: 25,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 80,
              },
            }}
            className="historical-dates__swiper"
          >
            {periods[activePeriod].events.map((event, index) => (
              <SwiperSlide key={index} className="historical-dates__slide">
                <div className="historical-dates__event">
                  <div className="historical-dates__event-year">{event.year}</div>
                  <div className="historical-dates__event-description">{event.description}</div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="historical-dates__pagination"></div>
        </div>
      </div>
    </div>
  );
};

export default HistoricalDates;
