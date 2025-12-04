import { SwiperSlide } from "swiper/react";
import programs from "../data/programs";
import PosterCard from "./PosterCard";
import Slider from "./Slider";

const WhatWeDoPrograms = () => {
  return (
    <section className="what-we-do__programs">
      <div className="glow"></div>
      <div className="block what-we-do__background"></div>
      <div className="container what-we-do__container">
        <header className="header">
          <h1 className="what-we-do__heading">
            Gatherings. Programs. Ministries.
          </h1>
        </header>
        <Slider isBtnWhite={true}>
          {programs.map((program) => (
            <SwiperSlide>
              <PosterCard
                src={program.src}
                heading={program.heading}
                path={program.path}
              >
                {program.description}
              </PosterCard>
            </SwiperSlide>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default WhatWeDoPrograms;
