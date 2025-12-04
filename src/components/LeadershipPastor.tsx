import PersonCard from "./PersonCard";
import JCMC from "../assets/additionals/john_cesar_miguel_capistrano.webp";
import LBD from "../assets/additionals/lily_beth_diaz.webp";

const pastors = [
  {
    src: JCMC,
    heading: "JC",
    description: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vitae labore
        quo nemo quam consequatur sit minus esse id illo sunt.
    `,
  },
  {
    src: LBD,
    heading: "Lily Beth Diaz",
    description: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vitae labore
        quo nemo quam consequatur sit minus esse id illo sunt.
    `,
  },
];

const LeadershipPastor = () => {
  return (
    <section className="block container">
      <header className="leadership__header">
        <h1>Meet Our Team</h1>
      </header>
      <header>
        <h2 className="leadership__heading">Our Pastors</h2>
      </header>
      <div className="flex flex--wrap gap--lg justify--center">
        {pastors.map((pastor) => (
          <PersonCard src={pastor.src} heading={pastor.heading}>
            {pastor.description}
          </PersonCard>
        ))}
      </div>
    </section>
  );
};

export default LeadershipPastor;
