import JCMC from "../assets/additionals/john_cesar_miguel_capistrano.webp";
import ACA from "../assets/additionals/ana_ceniza_abarca.webp";
import JM from "../assets/additionals/jocely_montilla.webp";
import CC from "../assets/additionals/cesar_castillo.webp";
import LBD from "../assets/additionals/lily_beth_diaz.webp";
import AT from "../assets/additionals/aira_tugano.webp";
import LAJ from "../assets/additionals/levy_abarca_jr.webp";
import MRL from "../assets/additionals/ma_regina_layson.webp";
import Program from "../assets/program.png";
import HeadFeature from "./HeadFeature";

const ministries = [
  {
    heading: "Cesar Castillo",
    src: CC,
    name: "Praise & Worship Team",
    logo: Program,
    description: `
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita harum
      possimus quis vel cum assumenda, voluptas quidem? Quae, repellat culpa!
    `,
  },
  {
    heading: "Ana Ceniza Abarca",
    src: ACA,
    name: "Youth Ministry",
    logo: Program,
    description: `
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita harum
      possimus quis vel cum assumenda, voluptas quidem? Quae, repellat culpa!
    `,
  },
  {
    heading: "John Cesar Miguel Capistrano",
    src: JCMC,
    name: "Discipleship Ministry",
    logo: Program,
    description: `
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita harum
      possimus quis vel cum assumenda, voluptas quidem? Quae, repellat culpa!
    `,
  },
  {
    heading: "Levy Abarca Jr.",
    src: LAJ,
    name: "Media Ministry",
    logo: Program,
    description: `
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita harum
      possimus quis vel cum assumenda, voluptas quidem? Quae, repellat culpa!
    `,
  },
  {
    heading: "Ma. Regina Layson",
    src: MRL,
    name: "Kids Ministry",
    logo: Program,
    description: `
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita harum
      possimus quis vel cum assumenda, voluptas quidem? Quae, repellat culpa!
    `,
  },
  {
    heading: "Jocelyn Montilla",
    src: JM,
    name: "Ushering Team",
    logo: Program,
    description: `
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita harum
      possimus quis vel cum assumenda, voluptas quidem? Quae, repellat culpa!
    `,
  },
  {
    heading: "Aira Tugano",
    src: AT,
    name: "Women's Ministry",
    logo: Program,
    description: `
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita harum
      possimus quis vel cum assumenda, voluptas quidem? Quae, repellat culpa!
    `,
  },
  {
    heading: "Lily Beth Diaz",
    src: LBD,
    name: "Outreach Ministry",
    logo: Program,
    description: `
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita harum
      possimus quis vel cum assumenda, voluptas quidem? Quae, repellat culpa!
    `,
  },
  {
    heading: "Ariane David Tugano Young",
    src: JCMC,
    name: "Professional Ministry",
    logo: Program,
    description: `
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita harum
      possimus quis vel cum assumenda, voluptas quidem? Quae, repellat culpa!
    `,
  },
];

const LeadershipMinistry = () => {
  return (
    <section className="block container">
      <header className="header leadership__header">
        <h2 className="leadership__heading">Our Ministry Heads</h2>
      </header>
      <div className="leadership__container">
        {ministries.map((ministry) => (
          <HeadFeature
            heading={ministry.heading}
            logo={ministry.logo}
            featureRole="Ministry Head"
            featureName={ministry.name}
            featureSrc={ministry.src}
          >
            {ministry.description}
          </HeadFeature>
        ))}
      </div>
    </section>
  );
};

export default LeadershipMinistry;
