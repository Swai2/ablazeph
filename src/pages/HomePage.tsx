import FinalHero from "../components/FinalHero";
import Hero from "../components/Hero";
import HomeContact from "../components/HomeContact";
import HomePastors from "../components/HomePastors";
import HomeMemories from "../components/HomeMemories";
import HomePrograms from "../components/HomePrograms";
import TestimonialBlock from "../components/TestimonialBlock";
import SubHero from "../components/SubHero";

const testimonialComments = [
  {
    name: "Raya Matiga",
    date: "No Date",
    commenterType: "Member",
    comment: `
      I was at my lowest, everything felt like it was falling apart, 
      and loneliness was consuming me. Joining the fellowship felt like 
      God reaching out through His people. It helped me discover myself, 
      heal, and grow into a better version of who I was. Even at work, 
      I now carry the values and lessons I've learned from being part of 
      the young professionals community, allowing them to shape the way 
      I work and interact with others.
    `,
  },
  {
    name: "Edward Marcellana",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Ablaze really helped me not just spiritually but also mentally and 
      emotionally. There are people I can count on, tell my problems to, 
      and who help me get through them. Basically, the Church is my safe 
      space where I can share things I don't usually say to my family or others.
    `,
  },
  {
    name: "Jhazper Quizzagan",
    date: "No Date",
    commenterType: "Member",
    comment: `
      I remember nataniman ako ng word of God when I was in 2nd year pa lang 
      kay Pastor Marvin, then I remember when was in 4th year si Sir Alis 
      invited us sa cell group. Pumunta ako kasi akala ko para sa grades, 
      pero meron palang move ang Lord, tas doon na po ako nagtuloy-tuloy. 
      Doon ko nakita yung peace na hindi ko makita sa iba. It helped me grow 
      in my faith at natuklasan ko yung talents ko—dati di ko alam na marunong 
      pala ako kumanta, sumayaw, at tumugtog ng instrument. Ngayon, lalo pang 
      lumalim dahil meron na rin pong guidance sa simbahan. Salamat po sa Diyos 
      sa lahat ng blessings na ibinigay sa akin sa pamamagitan ng Church at sa 
      mga taong nag-guide sa akin.
    `,
  },
  {
    name: "Elysha Abarca",
    date: "No Date",
    commenterType: "Member",
    comment: `
     I was 14 and lost, but after weeks of fellowship with “church people” 
     and attending discipleship sessions, I knew God was moving and molding 
     me into becoming better. God indeed works in mysterious ways, and my 
     14-year-old self would have never expected to be in this great condition. 
     I thank God for all the things He mended and for the life of my sister who 
     invited me to their Bible study. The one thing I enjoyed the most at church 
     is the fellowship with other people; after creating bonds, I've never left 
     early again. Interacting with them and witnessing how wonderful God is moving 
     in their lives makes my heart go “yippie”, and I feel very blessed being 
     around these wonderful people.
    `,
  },
  {
    name: "Mary Jane Montilla Gaspe",
    date: "No Date",
    commenterType: "Member",
    comment: `
     As a youth in the church, Ablaze has really helped me grow spiritually and as 
     a person. The people, my discipleship leader, and even my pastors have made 
     a big contribution in shaping me into who I am today. The Ablaze family has 
     been leading and guiding me to live a righteous and Christlike life. I am 
     blessed by their lives and grateful to be part of Ablaze Church.
    `,
  },
  {
    name: "Kelzie Tugano",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Sa church, ang saya kasi feel ko na part ako ng family! I love yung worship 
      sessions, super inspiring din yung sermons na practical at relevant sa struggles 
      namin as students/young adults, at yung fellowship after service—kakulitan sa 
      tambayan, potluck, pag-volunteer sa outreach events, at pagkilala sa friends 
      na nagiging accountability partners ko. Every Sunday, parang reset button para 
      sa soul ko.
    `,
  },
  {
    name: "Lyca Jomadiao",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Ang nakakatulong po sakin sa Ablaze is yung mas kilalanin po si Lord, at mas 
      natutunan kong making sa salita Nya. Nageenjoy din po ako to worship Him.
    `,
  },
  {
    name: "Mary Ann Rodriguez",
    date: "No Date",
    commenterType: "Member",
    comment: `
      Nakatulong ang Ablaze for Jesus Family Church sa akin for the past 12yrs sa 
      pamamagatin na tinulungan nila ako na mas maging malalim sa Pananampalataya sa 
      Panginoon. Mas maging matatag sa kahit anu mang pagsubok. Tinulungan din nila 
      ako na gamitin ang bawat talent na binibigay ni Lord para gamitin sa Kingdom Nya 
      at Patuloy syang papurihan.
    `,
  },
];

const HomePage = () => {
  return (
    <>
      <Hero />
      <SubHero />
      <HomePrograms />
      <HomeMemories />
      <HomePastors />
      <TestimonialBlock testimonialComments={testimonialComments} />
      <FinalHero />
      <HomeContact />
    </>
  );
};

export default HomePage;
