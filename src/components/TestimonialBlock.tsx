import { IoChatbubbleSharp } from "react-icons/io5";
import Testimonial from "./Testimonial";

interface Testimonial {
  name: string;
  date: string;
  commenterType: string;
  comment: string;
}

interface Props {
  testimonialComments: Testimonial[];
}

const TestimonialBlock = ({ testimonialComments }: Props) => {
  return (
    <section className="testimonials">
      <div className="circle"></div>
      <div className="block container">
        <header>
          <h2>From the Hearts of Our Members.</h2>
        </header>
        <div className="flex gap--md align--center">
          <span className="flex justify--center align--center justify--center testimonial__bubble">
            <IoChatbubbleSharp />
          </span>
          <span className="testimonial__text">Success Stories</span>
        </div>
        <div className="grid grid--1x2 gap--sm">
          {testimonialComments.map((tc) => (
            <Testimonial
              name={tc.name}
              date={tc.date}
              commenterType={tc.commenterType}
            >
              {tc.comment}
            </Testimonial>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialBlock;
