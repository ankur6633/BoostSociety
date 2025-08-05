import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Background1 from "/images/Background23.png";
import Background2 from "/images/Background24.png";
import { MoveRight } from "lucide-react";

const ImageSliderSection = () => {
  const sliderRef = useRef(null);

  const slides = [
    {
      image: Background1,
      heading: "BoostSociety.Ai",
      paragraph:
        "Welcome to Business BOOST! Society™. Join a community of like-minded business owners committed to positive impact and sustainable growth. At Business BOOST! Society™, we connect strategic vision with tangible results.",
    },
    {
      image: Background2,
      heading: "Business BOOST! Society™",
      paragraph:
        "We offer a cutting-edge platform for hosting various programs, featuring expert-led cohorts & advanced tools. Explore dynamic partnership opportunities and see how we can elevate your organization or help you join one of our transformative cohorts!",
    },
  ];

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="w-full">
      <Slider ref={sliderRef} {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative">
            <div
              className="relative w-screen aspect-[16/9] flex items-center bg-contain bg-top bg-no-repeat"
              style={{ backgroundImage: `url('${slide.image}')` }}
            >
              <div className="absolute inset-0 bg-opacity-40 z-0"></div>

              {/* Content */}
              <div className="relative z-10 w-full max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-white gap-6">
                
                {/* Left Section (Heading + Paragraph) */}
                <div className="w-full md:w-2/3 ml-5 md:ml-10">
                  <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-tight whitespace-nowrap">
                    {slide.heading}
                  </h1>
                  <p className="text-sm md:text-lg lg:text-xl mt-4 leading-relaxed">
                    {slide.paragraph}
                  </p>
                </div>

                {/* Right Section (Button) */}
                <div className="w-full md:w-1/3 flex md:justify-end mt-5 md:mt-0">
                  <button className="px-5 md:px-8 py-3 md:py-4 text-sm md:text-lg font-semibold text-white bg-[rgb(209,67,12)] rounded-lg hover:bg-[rgb(180,55,10)] transition flex items-center gap-2">
                    Know more
                    <MoveRight className="w-5 h-5 md:w-6 md:h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageSliderSection;
