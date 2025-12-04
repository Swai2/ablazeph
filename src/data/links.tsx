import { BiSolidDonateHeart } from "react-icons/bi";
import { FaHandshake } from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";
import { LuSpeech } from "react-icons/lu";
import { MdAutoStories, MdOndemandVideo, MdEmail } from "react-icons/md";
import { RiGalleryView, RiCrossFill, RiTeamFill } from "react-icons/ri";
import { FaPray } from "react-icons/fa";

export const leftLinks = [
  {
    name: "Highlights",
    dropdown: [
      {
        name: "Gallery/Media",
        path: "gallery",
        description: "Watch our videos",
        icon: <RiGalleryView />,
        isBordered: true,
      },
      {
        name: "Testimonials/Stories",
        path: "testimonial",
        description: "Discover our impact stories",
        icon: <MdAutoStories />,
        isBordered: true,
      },
      {
        name: "Sermons/Messages",
        path: "sermons",
        description: "Worship services/outreach ",
        icon: <LuSpeech />,
        isBordered: false,
      },
    ],
  },
  {
    name: "Our Mission & People",
    dropdown: [
      {
        name: "About Us",
        path: "about",
        description: "Story & core beliefs",
        icon: <RiCrossFill />,
        isBordered: true,
      },
      {
        name: "Leadership/Team",
        path: "leadership",
        description: "Pastors/elders/ministry heads",
        icon: <RiTeamFill />,
        isBordered: false,
      },
    ],
  },
  {
    name: "Our Communities",
    dropdown: [
      {
        name: "What we Do",
        path: "what-we-do",
        description: "Gatherings/programs/ministries",
        icon: <FaPeopleGroup />,
        isBordered: true,
      },
      {
        name: "Join",
        path: "involved",
        description: "Participation & service",
        icon: <FaHandshake />,
      },
    ],
  },
];

export const rightLinks = [
  {
    name: "Events",
    path: "events",
    description: "Past & upcoming events",
    icon: <MdOndemandVideo />,
  },
  {
    name: "Give",
    path: "give",
    description: "Gcash/bank transfer",
    icon: <BiSolidDonateHeart />,
  },
  {
    name: "Contact Us",
    path: "contact",
    description: "Email/visit/social media",
    icon: <MdEmail />,
  },
  {
    name: "Need a Prayer?",
    path: "need-a-prayer",
    description: "Send prayers",
    icon: <FaPray />,
  },
];
