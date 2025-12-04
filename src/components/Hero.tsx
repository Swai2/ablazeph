import Button from "./Button";
import Img from "./Img";
import HeroCollage from "../assets/additionals/hero_collage.jpg";
import Slash from "../assets/slash.jpg";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="flex flex--column align--center block--primary hero">
      <Img src={Slash} className="slash" />
      <div className="flex flex--column align--center hero__content">
        <span className="hero__destination">
          2F MGC Veranda Tinajeros Malabon City
        </span>
        <header>
          <h1>Ablaze for Jesus Family Church</h1>
        </header>
        <span className="hero__tagline">
          Loving God, Loving People, Making Disciples
        </span>
        <div className="flex flex--column gap--md hero__btns">
          <Link to="/what-we-do">
            <Button type="outline">Learn More</Button>
          </Link>
          <Button color="special">Sign Up for a Discipleship Group</Button>
        </div>
        <span className="hero__cta">Join us every Sunday at 10:00 AM</span>
      </div>
      <div className="hero__container">
        <div className="hero__gradient"></div>
        <Img src={HeroCollage} />
      </div>
    </section>
  );
};

export default Hero;
