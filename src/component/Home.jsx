import React, { useEffect, useState } from "react";
import Banner from "../component/banner/Banner";
import Cursul from "./banner/Cursul";

function Home() {
  const [blurValue, setBlurValue] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const blur = Math.min(scrollTop / 50, 10);
      setBlurValue(blur);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Banner */}
      <div
        className="ban w-full h-[500px] overflow-hidden transition-all duration-300"
        style={{ filter: `blur(${blurValue}px)` }}
      >
        <Banner />
      </div>

      {/* New Arrivals Section */}
      <section className="w-full bg-gray-100 py-12 flex justify-center">
        <div className="w-full max-w-7xl flex flex-col items-center px-4 md:px-10 lg:px-5 lg:pb-20">
          {/* Section Title */}
          <h1 className="text-4xl md:text-5xl italic font-sans mb-10 text-center">
            New Arrivals
          </h1>

          {/* Carousel */}
          <Cursul />
        </div>
      </section>
    </>
  );
}

export default Home;
