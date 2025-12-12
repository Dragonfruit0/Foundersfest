import { Users, Lightbulb, Presentation, Handshake, Mic, ShoppingBag, Award, MessageCircle, MapPin, Calendar, Globe, Rocket, Heart, Briefcase, Zap } from 'lucide-react';

export const BOOK_STALL_LINK = "https://forms.gle/sqQVeYccwVSjZmmV8";

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stalls', href: '#stalls' },
  { label: 'Impact', href: '#impact' },
  { label: 'Demographics', href: '#demographics' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Contact', href: '#contact' },
];

export const PILLARS = [
  {
    title: "Startups & Small Businesses",
    description: "Enabling startups and SMBs to gain visibility, tap into community support, and connect with Hyderabad’s expanding innovation ecosystem.",
    icon: Rocket
  },
  {
    title: "Mentor & Investor Lounge",
    description: "An exclusive lounge where mentors and investors connect with the region’s most promising founders",
    icon: Users
  },
  {
    title: "Panels",
    description: "Conversations that bring founders, leaders, and operators together to share lessons you won’t find in books",
    icon: Mic
  },
  {
    title: "Sponsors & Partners",
    description: "A collective of organisations who believe in our mission and walk with us in building Hyderabad’s entrepreneurial future",
    icon: Handshake
  }
];

export const STALL_PRICING = [
  {
    type: "Basic Stall",
    price: "₹15,000/-",
    description: "Perfect for exhibitors and emerging startups",
    features: [
      "10x10 ft (8ft height)",
      "1 Table, 2 Chairs",
      "Standard Stall Allocation"
    ],
    bg: "bg-[#FFFACD]", // Light cream
    text: "text-black",
    highlight: false
  },
  {
    type: "Gold Stall",
    price: "₹20,000/-",
    description: "Enhanced visibility for growing businesses",
    features: [
      "10x10 ft (8ft height)",
      "High Visibility Stall Allocation",
      "Marketing Campaign"
    ],
    bg: "bg-brand-yellow", // Gold
    text: "text-black",
    highlight: true,
    tag: "RECOMMENDED"
  },
  {
    type: "Platinum Stall",
    price: "₹30,000/-",
    description: "Maximum exposure and premium positioning",
    features: [
      "10x10 ft (8ft height)",
      "3 side Stall opening",
      "Marketing Campaign"
    ],
    bg: "bg-[#E5E4E2]", // Platinum/Silver
    text: "text-black",
    highlight: false
  },
  {
    type: "VIP Stall",
    price: "₹50,000/-",
    description: "High-priority location ensuring your brand remains front and centre",
    features: [
      "Prime placement right next to the main stage",
      "Priority mention in official communications",
      "Maximum exposure during all stage activities",
      "Hard-wall premium stall structure (20x10 ft (8ft height))"
    ],
    bg: "bg-[#333333]", // Dark Grey
    text: "text-white",
    highlight: false
  }
];

export const SNEAK_PEEK = [
  {
    title: "Masterclass Series",
    desc: "Participants of the Founders' Fest will get access to expert-led workshops designed to enhance their entrepreneurial skills and industry knowledge.",
    icon: Presentation
  },
  {
    title: "Access to Online Marketplace",
    desc: "Post Founders' Fest, participants can continue showcasing and selling their offerings on our Marketplace, keeping their products in the spotlight and reaching a broader audience.",
    icon: ShoppingBag
  },
  {
    title: "Founders' Fest Awards",
    desc: "A curated recognition platform celebrating outstanding startups, small businesses and innovators through a transparent pay-and-nominate model, spotlighting the people shaping Hyderabad’s entrepreneurial story.",
    icon: Award
  },
  {
    title: "Panel Discussions",
    desc: "Founders' Fest '25 will feature dynamic panel discussions with industry leaders, successful entrepreneurs, and subject matter experts, offering valuable insights on startup growth, innovation, funding, and market trends.",
    icon: MessageCircle
  },
  {
    title: "Mentor & Investor Lounge",
    desc: "Participants & attendees gain exclusive access to experienced mentors for personalized guidance and building crucial relationships.",
    icon: Users
  },
  {
    title: "Social Entrepreneurs & Founders Collaboration",
    desc: "Founders' Fest aims at promoting collaboration among entrepreneurs from across the city, creating opportunities for partnerships and shared growth.",
    icon: Handshake
  }
];

export const SPEAKERS = [
  { name: "Jayesh Ranjan", title: "Special Chief Secretary, Government of Telangana", image: "components/images/speakers/jayesh.png" },
  { name: "V.C. Sajjanar", title: "Commissioner of the Hyderabad City Police", image: "components/images/speakers/sajjanar.png" },
  { name: "Amer Ali Khan", title: "Editor-in-Chief - The Siasat Daily", image: "components/images/speakers/amer ali khan.png" },
  { name: "Sumaira Rasool Khan", title: "Advocate & Director, Shadan Medical College", image: "components/images/speakers/sumaira rasool khan.png" },
  { name: "Srinivas Rao Mahankali", title: "Former CEO - T-Hub", image: "components/images/speakers/srinivas rao.png" },
  { name: "Ajit Rangnekar", title: "Director General of RICH", image: "components/images/speakers/ajit rangnekar.png" },
  { name: "K.M. Fasihuddin", title: "Director, Global Professional Colleges", image: "components/images/speakers/km fasiuddin.png" },
  { name: "Mohammed Fayaz", title: "Founder, Triumphs of Talent", image: "components/images/speakers/fayaz.png" },
  { name: "Mohammed Zakiuddin", title: "Regional Director - Sahulat Microfinance Society", image: "components/images/speakers/zakiuddin.png" },
  { name: "Dr. Khizer Hussain Junaidy", title: "Founder - Caspian Healthcare", image: "components/images/speakers/dr khizer hussain.png" },
  { name: "Dr. Amreen MD", title: "Consultant pediatrician with Caspian Healthcare", image: "components/images/speakers/dr amreen md.png" },
  { name: "Mohammed Sahil Taiyebi", title: "Co-Founder - Bhai ki Chai", image: "components/images/speakers/sagil tayebi.png" },
  { name: "Mohd Sami Uddin", title: "Co-founded - Country Chicken Co.", image: "components/images/speakers/mohd sami uddin.png" },
  { name: "Vikas Katragadda", title: "Co-founder and Operating Partner at NaandiVentures", image: "components/images/speakers/vikas katragadda.png" },
  { name: "Ayesha Rubina", title: "Chief executive officer - Center for Social Sciences", image: "components/images/speakers/ayesha rubina.png" },
  { name: "Habib Ali", title: "Founder-CEO, BeAble Health", image: "components/images/speakers/habib ali.png" },
  { name: "Rumaan Mecci", title: "Sahayata Trust", image: "components/images/speakers/rumaan mecci.png" },
  { name: "Kiran Maverick", title: "Founder - The August Fest", image: "components/images/speakers/kiran maverick.png" },
  { name: "Sadiya Sabera", title: "Chief Executive Officer at The Hacking School", image: "components/images/speakers/sadiya sabera.png" },
  { name: "Ruhi Sultana", title: "Founder - Urban Silayi", image: "components/images/speakers/ruhi sultana.png" }
];

export const ZONES = [
  { name: "Social Impact Pavillion", icon: Heart },
  { name: "Corporate Pavillion", icon: Briefcase },
  { name: "Investor Lounge", icon: Users },
  { name: "DeepTech Zone", icon: Zap },
  { name: "Future Founders Arena", icon: Lightbulb },
  { name: "Women Led Innovations", icon: Rocket }
];

export const SECTORS_DATA = [
  { name: 'Healthcare', value: 10, fill: '#8884d8' },
  { name: 'E-Commerce', value: 10, fill: '#83a6ed' },
  { name: 'SaaS', value: 10, fill: '#8dd1e1' },
  { name: 'Social Impact', value: 10, fill: '#82ca9d' },
  { name: 'Education', value: 5, fill: '#a4de6c' },
  { name: 'Sustainability', value: 4, fill: '#d0ed57' },
  { name: 'AI & Auto', value: 2, fill: '#ffc658' },
  { name: 'FoodTech', value: 2, fill: '#ff8042' },
];

export const ATTENDEE_DATA = [
  { name: 'Students', value: 31.6, fill: '#FFD700' },
  { name: 'Entrepreneurs', value: 15.8, fill: '#E5E4E2' },
  { name: 'Local Businesses', value: 12.7, fill: '#A9A9A9' },
  { name: 'Families', value: 12.7, fill: '#696969' },
  { name: 'Media', value: 8.9, fill: '#555555' },
  { name: 'Mentors', value: 6.3, fill: '#333333' },
  { name: 'Executives', value: 6.3, fill: '#1a1a1a' },
];
