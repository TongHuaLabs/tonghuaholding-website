import React from 'react';
import SwiperCarousel, { SwiperCarouselProps } from '../SwiperCarousel';
import { SwiperSlide } from 'swiper/react';
import { GatsbyImage } from 'gatsby-plugin-image';
import type { ImageSlides } from '@/types/image';

interface GalleryProps extends SwiperCarouselProps {
  slidesImage?: ImageSlides;
  className?: string;
}

const Gallery: React.FC<GalleryProps> = ({
  slidesImage,
  className,
  slidesPerView,
  spaceBetween,
  showNavigation,
  autoplay,
  pagination,
}) => {
  if (!slidesImage) {
    return <div />;
  }
  return (
    <SwiperCarousel
      showNavigation={showNavigation}
      pagination={pagination || { clickable: true }}
      autoplay={autoplay || { delay: 1500, disableOnInteraction: false }}
      slidesPerView={slidesPerView}
      spaceBetween={spaceBetween}
      loop
    >
      {slidesImage.map((image, key) => {
        const imageData = image?.image?.childImageSharp?.gatsbyImageData;
        return (
          <SwiperSlide key={key} className={className}>
            <div className="!aspect-w-16 !aspect-h-9 cover-lg">
              {imageData && (
                <GatsbyImage
                  alt=""
                  image={imageData}
                  className="w-full h-full rounded-lg object-cover"
                />
              )}
            </div>
          </SwiperSlide>
        );
      })}
    </SwiperCarousel>
  );
};

export default Gallery;
