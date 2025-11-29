import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import companybg from "/User/Home/companybg.png";
import company1 from "/User/Home/greenway.svg";
import company2 from "/User/Home/cappahhome.svg";
import company3 from "/User/Home/cappahint.svg";
import company4 from "/User/Home/ecu.svg";
import company5 from "/User/Home/dcw.svg";

// List of companies with their logos and URLs
const logoList = [
  { img: company1, url: "https://www.greenwayproducts.eu" },
  { img: company2, url: "https://www.cappah.nl" },
  { img: company3, url: "https://cappah-international.vercel.app" },
  { img: company4, url: "https://easy-clean-up.vercel.app" },
  { img: company5, url: "https://drycarwash.co/" },
 
  { img: company1, url: "https://www.greenwayproducts.eu" }, // Duplicated for smooth looping
  { img: company2, url: "https://www.cappah.nl" },
  { img: company3, url: "https://cappah-international.vercel.app" },
  { img: company4, url: "https://easy-clean-up.vercel.app" },
  { img: company5, url: "https://drycarwash.co/" },
];

const CompanyCarousel = () => {
  const settings = {
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 10000, // Smooth transition speed
    cssEase: "linear", // Ensures continuous movement
    arrows: false,
    dots: false,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 768,
        settings: { 
          slidesToShow: 3,
          speed: 8000 // Slightly slower on tablets for better visibility
        }
      },
      {
        breakpoint: 520,
        settings: { 
          slidesToShow: 2, // Reduced to show fewer logos on mobile
          speed: 6000 // Even slower on mobile for better visibility
        }
      }
    ]
  };

  return (
    <section className="relative w-full py-8 flex h-[100px] items-center justify-center bg-company">
      {/* Background Image */}
      <img
        src={companybg}
        className="w-full h-[100px] object-fill absolute top-0 left-0"
        alt="Background"
      />
      
      {/* Carousel */}
      <div className="w-full isolate_bars justify-center">
        <Slider {...settings}>
          {logoList.map((company, index) => (
            <div key={index} className="px-4 flex items-center justify-center">
              <a 
                href={company.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center"
              >
                <img
                  src={company.img}
                  alt={`Company ${index + 1}`}
                  className="w-[120px] h-[40px] md:w-[150px] md:h-[50px] object-contain transition-all duration-300 filter grayscale brightness-0 hover:filter-none"
                />
              </a>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default CompanyCarousel;