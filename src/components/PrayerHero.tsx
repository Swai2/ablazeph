import PrayerCard from "./PrayerCard";

const PrayerHero = () => {
  return (
    <section className="block container">
      <header className="prayer__header">
        <h1>Need a Prayer?</h1>
      </header>
      <div className="grid grid--1x2 gap--md">
        <PrayerCard heading="Send Prayers" btnName="Access Forms">
          Send prayers for us to include in our Mass intentions next Sunday!
        </PrayerCard>
        <PrayerCard heading="Contact Us!" btnName="Contact Us">
          Learn more about our Church and find us!
        </PrayerCard>
      </div>
    </section>
  );
};

export default PrayerHero;
