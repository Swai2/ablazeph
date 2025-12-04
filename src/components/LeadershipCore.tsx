import ModalFeature from "./ModalFeature";
import JCMC from "../assets/additionals/john_cesar_miguel_capistrano.webp";
import ACA from "../assets/additionals/ana_ceniza_abarca.webp";
import JM from "../assets/additionals/jocely_montilla.webp";
import CC from "../assets/additionals/cesar_castillo.webp";
import JMA from "../assets/additionals/johanna_marie_ andrade.webp";

const leaderships = [
  {
    src: JCMC,
    heading: "John Cesar Miguel Capistrano",
    description: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vitae labore
        quo nemo quam consequatur sit minus esse id illo sunt.
    `,
  },
  {
    src: ACA,
    heading: "Ana Ceniza Abarca",
    description: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vitae labore
        quo nemo quam consequatur sit minus esse id illo sunt.
    `,
  },
  {
    src: JM,
    heading: "Jocelyn Montilla",
    description: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vitae labore
        quo nemo quam consequatur sit minus esse id illo sunt.
    `,
  },
  {
    src: CC,
    heading: "Cesar Castillo",
    description: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vitae labore
        quo nemo quam consequatur sit minus esse id illo sunt.
    `,
  },
  {
    src: JMA,
    heading: "Johanna Marie Andrade",
    description: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vitae labore
        quo nemo quam consequatur sit minus esse id illo sunt.
    `,
  },
];

const LeadershipCore = () => {
  return (
    <section className="block container">
      <header>
        <h2 className="leadership__heading">Core Leaders</h2>
      </header>
      {leaderships.map((leadership) => (
        <ModalFeature src={leadership.src} heading={leadership.heading}>
          {leadership.description}
        </ModalFeature>
      ))}
    </section>
  );
};

export default LeadershipCore;
