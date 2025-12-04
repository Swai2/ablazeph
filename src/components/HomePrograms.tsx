import programs from "../data/programs";
import PosterCard from "./PosterCard";

const HomePrograms = () => {
  return (
    <section className="block container">
      <header className="header">
        <h2>What we Do</h2>
      </header>
      <div className="flex flex--wrap gap--lg justify--center">
        {programs.map((program) => {
          const limit = 50;

          const displayText = `${program.description.slice(0, limit)}...`;

          return (
            <PosterCard
              src={program.src}
              heading={program.heading}
              linkName={program.linkName}
              path={program.path}
            >
              {displayText}
            </PosterCard>
          );
        })}
      </div>
    </section>
  );
};

export default HomePrograms;
