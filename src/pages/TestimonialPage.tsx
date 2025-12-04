import TestimonialBlock from "../components/TestimonialBlock";
import TestimonialMessage from "../components/TestimonialMessage";
import TestimonialSlider from "../components/TestimonialSlider";

const testimonialComments = [
  {
    name: "Kevin Frederick Adrillana",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Being part of a church and discipleship helps me to be more open to people, 
      and break the walls of shame and fear. For me discipleship is also like a 
      therapy, it helps us to overcome our past, you can share your testimony to 
      others without getting judge, it helps you to reconnect and to get a deeper 
      relationship with God, it guides you whether you are in right track or not, 
      and lastly it helps you to grow and be mature.
    `,
  },
  {
    name: "Bianca Santos",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Discipleship helps me keep grounded in following Jesus, comforting and 
      encouraging me as I have the right people walking with me in my journey of 
      faith as I discover my purpose and calling. I enjoy the community in the 
      church and love how the church values family, reminding me that caring for 
      my family is also part of my ministry.
    `,
  },
  {
    name: "Judelyn Rebutar",
    date: "No Date",
    commenterType: "Member",
    comment: `
      It helped me grow spiritually as I get new and fresh revelations from the 
      verses shared, and I get to share testimonies of how God moved in my life. 
      We share our experiences as moms virtually, get tips and godly advices, and it's
       like a breath of fresh air every week—one of my avenues to breathe. What I enjoy
        at church is everything: the ministers, the devoted pastors, the ever-energetic 
        youths and young adults, the inspiring couples who always go to church together, 
        and of course, everyone loves the Lord.
    `,
  },
  {
    name: "Glaiza Macadangdang",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Being accountable to others helps me realize that I am not alone and that 
      there are people willing to be there when I need, becoming a give and take 
      form of showing and experiencing God's love. I really love worshiping the Lord, 
      having this genuine connection to different people, and being part of another 
      family not by blood—but by faith.
    `,
  },
  {
    name: "No Author",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Discipleship helped me deepen my relationship with God and understand my 
      purpose as a believer. Through mentoring and small group studies, natutunan 
      ko how to apply Biblical truths sa daily life ko, nahubog yung character ko—mas 
      naging patient, accountable, at intentional sa pag-build ng healthy relationships, 
      at sobrang malaking tulong ng support ng mga kasama ko sa discipleship para 
      lumago spiritually.
    `,
  },
  {
    name: "Chellsea Espayos",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Discipleship helped me grow by teaching me how to follow Jesus not just with words, 
      but with daily choices. Natutunan ko how to read the Bible with understanding, 
      pray with purpose, apply God's Word in real situations, and have people who guide, 
      correct, and encourage me.

      I enjoy being at church kasi it's where I feel peaceful and connected to God. 
      I love the worship and the messages that speak to my heart.
    `,
  },
  {
    name: "Ven Capistrano",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Discipleship helped me grow by giving me people who guide and walk with me. 
      Natuto akong magbasa ng Bible nang mas consistent, mag-pray nang mas totoo, 
      at maging open about my struggles. It helped me see my weaknesses but reminded 
      me that God is patient with me. Through discipleship, I learned how to live out 
      my faith and feel that I'm not alone, with people who care and encourage me 
      spiritually. I enjoy church kasi it feels like home. I love the worship, the 
      Word, and the people. Masaya ako kasi I can grow, learn, and serve God with others, 
      enjoy friendships, encouragement, and a sense of purpose. Church is where I 
      feel restored, inspired, and reminded of God's love—a place where I can be myself 
      and still be accepted.
    `,
  },
  {
    name: "Jillian Diaz",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Discipleship helped me grow by teaching me more about God and how to follow Him, 
      guiding me to make better choices and become kinder and more responsible.

      I enjoy church because I get to worship, learn new lessons about God, and 
      spend time with people who make me feel welcomed and supported
    `,
  },
  {
    name: "Ariane David Tugano",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Discipleship has deeply impacted my life by helping me grow in vulnerability, 
      stay accountable to my co-disciples, and be more intentional about studying the 
      Scriptures.

      I enjoy church for the fellowship, worship, and ministry! 
    `,
  },
];

const TestimonialPage = () => {
  return (
    <>
      <TestimonialSlider />
      <TestimonialBlock testimonialComments={testimonialComments} />
      <TestimonialMessage />
    </>
  );
};

export default TestimonialPage;
