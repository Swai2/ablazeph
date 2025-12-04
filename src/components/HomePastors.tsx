import PersonCard from "./PersonCard";
import JCMC from "../assets/additionals/john_cesar_miguel_capistrano.webp";
import ACA from "../assets/additionals/ana_ceniza_abarca.webp";
import JM from "../assets/additionals/jocely_montilla.webp";
import CC from "../assets/additionals/cesar_castillo.webp";
import JMA from "../assets/additionals/johanna_marie_ andrade.webp";
import LBD from "../assets/additionals/lily_beth_diaz.webp";
import Slider from "./Slider";
import { SwiperSlide } from "swiper/react";
import SlideCard from "./SlideCard";

const slides = [
  {
    heading: "John Cesar Miguel Capistrano",
    src: JCMC,
  },
  {
    heading: "Ana Ceniza Abarca",
    src: ACA,
  },
  {
    heading: "Jocelyn Montilla",
    src: JM,
  },
  {
    heading: "Cesar Castillo",
    src: CC,
  },
  {
    heading: "Johanna Marie Andrade",
    src: JMA,
  },
];

const HomePastors = () => {
  return (
    <section className="block container">
      <header className="header">
        <h2>Meet our Pastors</h2>
      </header>
      <div className="flex flex--wrap justify--center">
        <PersonCard src={JCMC} heading="John Cesar Miguel Capistrano">
          Senior Pastor
        </PersonCard>
        <PersonCard src={LBD} heading="Lily Beth Diaz">
          Associate Pastor
        </PersonCard>
      </div>
      <header>
        <h2>Meet Our Core Leaders</h2>
      </header>
      <Slider>
        {slides.map((slide, i) => (
          <SwiperSlide>
            <SlideCard
              heading={slide.heading}
              src={slide.src}
              style={i % 2 != 0 ? "light" : "dark"}
            ></SlideCard>
          </SwiperSlide>
        ))}
      </Slider>
    </section>
  );
};

export default HomePastors;
