import Events from "../assets/events.jpg";
import Sermon from "../assets/sermon.jpg";
import Feature from "./Feature";

const HomeMemories = () => {
  return (
    <section className="block block--shade memories">
      <div className="container memory__container">
        <header className="header">
          <h2>Memories</h2>
        </header>
        <Feature
          src={Events}
          heading="Events"
          btnName="Learn More"
          btnPath="events"
        >
          Our events are designed to inspire, equip, and connect our community.
          From all-out praise and worship and outreach programs to fellowship
          gatherings, each event is an opportunity to grow in faith, encounter
          God's presence, and strengthen the bonds of our church family.
        </Feature>
        <Feature
          src={Sermon}
          heading="Sermons"
          btnName="Learn More"
          btnPath="sermons"
        >
          Each message are grounded in the Word of God and delivered to guide,
          encourage, and transform lives. Each message is rooted in biblical
          truth and aims to strengthen your faith, deepen your understanding of
          Scripture, and help you live out God’s purpose every day
        </Feature>
      </div>
    </section>
  );
};

export default HomeMemories;
