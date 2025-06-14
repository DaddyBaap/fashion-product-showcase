
import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "./ui/carousel";

interface ImageCarouselProps {
  images: string[];
  autoPlay?: boolean;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images }) => {
  // Handle case where images array is empty or undefined
  if (!images || images.length === 0) {
    return (
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-200 flex items-center justify-center">
        <span className="text-gray-400">No image available</span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[3/4] overflow-hidden">
      <Carousel className="w-full h-full">
        <CarouselContent className="h-full -ml-0">
          {images.map((image, index) => (
            <CarouselItem key={index} className="h-full pl-0">
              <div className="relative w-full h-full">
                <img
                  src={image}
                  alt={`Product variant ${index + 1}`}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  onError={(e) => {
                    console.log('Image failed to load:', image);
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400';
                  }}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default ImageCarousel;
