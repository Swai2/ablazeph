import PersonCard from "./PersonCard";
import JCMC from "../assets/additionals/john_cesar_miguel_capistrano.webp";
import LBD from "../assets/additionals/lily_beth_diaz.webp";

const pastors = [
  {
    src: JCMC,
    heading: "John Cesar Miguel Capistrano",
    description: `
        Senior Pastor
    `,
  },
  {
    src: LBD,
    heading: "Lily Beth Diaz",
    description: `
        Associate Pastor
    `,
  },
];

const AboutPastors = () => {
  return (
    <section className="block container">
      <header className="header">
        <h2>Meet our Pastors</h2>
      </header>
      <div className="flex flex--wrap justify--center">
        {pastors.map((pastor) => (
          <PersonCard src={pastor.src} heading={pastor.heading}>
            {pastor.description}
          </PersonCard>
        ))}
      </div>
    </section>
  );
};

export default AboutPastors;
