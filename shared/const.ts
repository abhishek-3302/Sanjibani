export const COOKIE_NAME = "app_session_id";
export const ONE_YEAR_MS = 1000 * 60 * 60 * 24 * 365;

// Sanjibani NGO - Shared Constants
// Design Philosophy: Organic Minimalism with Depth
// Color Palette: Deep Forest Green (#1B5E20), Soft Sage Green (#A5D6A7), Cream (#F5F1E8)
// Typography: Poppins (display), Inter (body), Playfair Display (accent)

export const NGO_INFO = {
  name: "Sanjibani",
  tagline: "Empowering Lives, Enriching Communities",
  description:
    "A registered non-governmental organization based in Golaghat, Assam, dedicated to social welfare, environmental protection, education, and rural development.",
  location: "Mission Compound, Ward No. 9, Golaghat, Assam",
  pin: "785621",
  phone: ["+91-9678810713", "7896503328"],
  email: "contact@sanjibani.org",
  registrationNumber: "2013-14",
};

export const FOCUS_AREAS = [
  {
    id: "education",
    title: "Education",
    description:
      "Free coaching and educational support for underprivileged children",
    icon: "/images/focus-area/education.jpeg",
  },
  {
    id: "environment",
    title: "Environment",
    description: "Tree plantation and environmental sustainability initiatives",
    icon: "/images/focus-area/environment.jpeg",
  },
  {
    id: "women",
    title: "Women & Child Development",
    description: "Empowerment programs and livelihood support for women",
    icon: "/images/focus-area/empower.jpeg",
  },
  {
    id: "rural",
    title: "Rural Development",
    description: "Self-help groups and community development programs",
    icon: "/images/focus-area/rural.png",
  },
  {
    id: "health",
    title: "Health & Sanitation",
    description: "Health awareness and sanitation campaigns",
    icon: "/images/focus-area/health.png",
  },
];

export const IMPACT_STATS = [
  {
    number: "5000+",
    label: "Trees Planted",
    description: "Environmental restoration across Assam",
  },
  {
    number: "2500+",
    label: "Children Educated",
    description: "Free coaching and educational support",
  },
  {
    number: "1200+",
    label: "Women Empowered",
    description: "Through skill development programs",
  },
  {
    number: "50+",
    label: "Communities Served",
    description: "Health and awareness campaigns",
  },
];

export const PROGRAMS = [
  {
    id: "tree-plantation",
    title: "Tree Plantation & Environmental Drives",
    description:
      "We organize regular tree plantation drives along highways and rural areas, promoting environmental sustainability and social forestry. Our Mission LiFE initiatives focus on creating a greener Assam.",
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663464032610/Mhvi27Jmp4SWJizHJmiyiP/sanjibani-programs-environment-gKtBKPRBFahed93qiwCcDJ.webp",
    impact: "5000+ trees planted, 50+ plantation drives organized",
  },
  {
    id: "education",
    title: "Free Education & Coaching",
    description:
      "Providing free coaching classes for economically weaker students, focusing on literacy awareness and educational development. We believe education is the key to breaking the cycle of poverty.",
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663464032610/Mhvi27Jmp4SWJizHJmiyiP/sanjibani-programs-education-oBwvJMZxmD9ihhdtr9SCRX.webp",
    impact: "2500+ children supported, 100+ coaching sessions annually",
  },
  {
    id: "women-empowerment",
    title: "Women Empowerment & SHG",
    description:
      "Supporting Self-Help Groups and providing women with skill development training in traditional crafts and income-generating activities. We empower women to become economically independent.",
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663464032610/Mhvi27Jmp4SWJizHJmiyiP/sanjibani-programs-women-XnsdY3HeV7MeuQwUG37Zxq.webp",
    impact: "1200+ women trained, 80+ SHGs supported",
  },
  {
    id: "health-sanitation",
    title: "Health & Sanitation Awareness",
    description:
      "Conducting health awareness camps in tea garden areas and rural communities. We focus on hygiene, sanitation, and disease prevention, including HIV/AIDS awareness initiatives.",
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663464032610/Mhvi27Jmp4SWJizHJmiyiP/sanjibani-programs-health-jZRPZfaR65cpUTFUKsCVnG.webp",
    impact: "10000+ people reached, 30+ health camps conducted",
  },
];

export const ACTIVITIES = [
  {
    title: "World Environment Day",
    date: "June 5",
    description: "Annual tree plantation and environmental awareness drive",
  },
  {
    title: "World Women's Day",
    date: "March 8",
    description: "Women empowerment programs and skill development workshops",
  },
  {
    title: "World AIDS Day",
    date: "December 1",
    description: "Health awareness campaigns and community outreach",
  },
  {
    title: "Children's Day",
    date: "November 14",
    description:
      "Educational programs and support for underprivileged children",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Registered NGO",
    description: "Societies Registration Act, 2013-14",
    icon: "✅",
  },
  {
    title: "CSR Approved",
    description: "Government of India CSR Registration",
    icon: "✅",
  },
  {
    title: "Government Recognized",
    description: "Deputy Commissioner, Golaghat",
    icon: "✅",
  },
  {
    title: "Environmental Recognition",
    description: "Pollution Control Board, Assam",
    icon: "✅",
  },
];

export const TESTIMONIALS = [
  {
    name: "Priya Devi",
    role: "Beneficiary, Education Program",
    quote:
      "Sanjibani's free coaching helped me secure admission to college. I'm now pursuing engineering!",
    image: "👩‍🎓",
  },
  {
    name: "Rajesh Kumar",
    role: "Volunteer, Environment Program",
    quote:
      "Being part of the tree plantation drives gives me immense satisfaction. We're making a real difference.",
    image: "🌱",
  },
  {
    name: "Anita Sharma",
    role: "SHG Member, Women Empowerment",
    quote:
      "Through Sanjibani's program, I learned traditional weaving and now earn a sustainable income.",
    image: "👩‍🎨",
  },
];

export const NAVIGATION = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Programs", path: "/programs" },
  { label: "Impact", path: "/impact" },
  { label: "CSR & Partners", path: "/csr" },
  { label: "Donate", path: "/donate" },
  { label: "Contact", path: "/contact" },
];

export const SEO_META = {
  home: {
    title:
      "Sanjibani NGO | Environmental & Social Welfare Organization in Assam",
    description:
      "Sanjibani is a CSR-registered NGO in Golaghat, Assam working in education, environment, women empowerment, and rural development. Join us to create impact.",
    keywords:
      "NGO Assam, Environmental NGO, CSR registered, Women empowerment, Rural development",
  },
  about: {
    title: "About Sanjibani NGO | Mission, Vision & Values",
    description:
      "Learn about Sanjibani's mission to uplift communities through education, health, environment, and social welfare initiatives in rural Assam.",
    keywords:
      "NGO Golaghat, Social welfare, Community development, Environmental protection",
  },
  programs: {
    title: "Our Programs | Sanjibani NGO",
    description:
      "Explore our programs in education, environment, women empowerment, health, and rural development.",
    keywords:
      "Education NGO, Tree plantation, Women empowerment NGO, Health awareness",
  },
  impact: {
    title: "Our Impact & Activities | Sanjibani NGO",
    description:
      "Discover the real-world impact of Sanjibani's initiatives and our community activities.",
    keywords:
      "NGO impact, Community programs, Social impact, Environmental initiatives",
  },
  csr: {
    title: "CSR & Partnerships | Sanjibani NGO",
    description:
      "Partner with Sanjibani for CSR projects and create lasting social impact.",
    keywords:
      "CSR registered NGO, Corporate partnerships, Social responsibility",
  },
  donate: {
    title: "Donate to Sanjibani NGO | Support Our Mission",
    description:
      "Your donation helps us support education, environment, and community development in Assam.",
    keywords: "Donate NGO, Support education, Environmental conservation",
  },
  contact: {
    title: "Contact Sanjibani NGO | Get in Touch",
    description:
      "Contact us to learn more about our programs, volunteer, or partner with us.",
    keywords: "Contact NGO, Volunteer opportunities, Partnership inquiries",
  },
};
