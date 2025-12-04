import LeadershipCore from "../components/LeadershipCore";
import LeadershipMinistry from "../components/LeadershipMinistry";
import LeadershipPastor from "../components/LeadershipPastor";

const LeadershipPage = () => {
  return (
    <>
      <LeadershipPastor />
      <LeadershipCore />
      <LeadershipMinistry />
    </>
  );
};

export default LeadershipPage;
