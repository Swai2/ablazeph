import Button from "./Button";

interface Props {
  heading: string;
  children: string;
  btnName: string;
}

const PrayerCard = ({ heading, children, btnName }: Props) => {
  return (
    <div className="prayer__card">
      <h2>{heading}</h2>
      <p className="prayer__description">{children}</p>
      <Button color="accent">{btnName}</Button>
    </div>
  );
};

export default PrayerCard;
