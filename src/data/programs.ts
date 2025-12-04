import SundayServices from "../assets/additionals/sunday_services.webp";
import PrayerMeeting from "../assets/additionals/prayer_meeting.webp";
import Ministries from "../assets/additionals/ministries.webp";

const programs = [
  {
    src: SundayServices,
    heading: "Sunday Services",
    description: `
    Join us every Sunday as we come together to worship God and grow in His Word. 
    Our service features passionate praise, heartfelt prayer, and 
    powerful Biblical teaching that inspires transformation and equips 
    you to live out your faith. Experience God's presence and connect with a family 
    committed to following Jesus.
`,
    linkName: "Learn More",
    path: "what-we-do",
  },
  {
    src: PrayerMeeting,
    heading: "Prayer Meeting",
    description: `Every Saturday at 6 PM, we come together to pray and seek God's presence, 
    believing in the power of prayer to bring healing, hope, and breakthrough.
`,
    linkName: "Learn More",
    path: "what-we-do",
  },
  {
    src: Ministries,
    heading: "Ministries",
    description: `At Ablaze for Jesus Family Church, we have a variety of ministries designed 
      to serve God, grow believers, and impact our community. From children and youth programs
      to worship, outreach, and discipleship, each ministry is a place to use your gifts, 
      deepen your faith, and make a difference in the lives of others.
`,
    linkName: "Learn More",
    path: "what-we-do",
  },
];

export default programs;
