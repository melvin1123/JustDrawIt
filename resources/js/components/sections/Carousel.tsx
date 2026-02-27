import React from "react";


interface CarouselContent {
  imageUrl: string;
  children?: React.ReactNode
}

export default function Carousel({ imageUrl, children }: CarouselContent) {
  return (
    <div className="vw-full h-96 bg-jdbrown -ml-23 relative ">
      <img
        src={imageUrl}
        alt="carousel"
        className="w-full h-full object-fit"
      />
      {children}
    </div>
  );
}
