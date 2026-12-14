// Local study only. Map your own licensed assets here before publishing.
export const hero = "/study/hero.webp";
export const foreground = "/study/foreground.png";
export const group = "/study/team.webp";
export const back = "/study/back.png";
export const front = "/study/front.png";
export const strip = Array.from(
  { length: 12 },
  (_, i) => "/study/strip-" + i + ".webp",
);
export const people = [
  ["Teegan", "Front-end Developer"],
  ["Niaal", "UX & Project Lead"],
  ["Jay", "Founder & CEO"],
  ["Lee", "Technical Director"],
  ["Alistair", "SEO Specialist"],
  ["Dan", "Creative Director"],
  ["Jodie", "Production Manager"],
  ["Lia", "Front-end Developer"],
  ["Sam", "Front-end Developer"],
  ["Janmay", "Mobile Developer"],
  ["Nathalie", "Delivery Lead"],
  ["Phill", "Lead Designer"],
  ["DT", "Back-end Developer"],
  ["Ross", "Back-end Developer"],
  ["Matt", "Back-end Developer"],
  ["Sharné", "Projects & People"],
  ["Jasmine", "Designer"],
  ["Paul", "Implementation Director"],
  ["Jess", "Designer"],
  ["Dedy", "Back-end Developer"],
].map(([name, role], i) => ({
  name,
  role,
  src: "/study/portrait-" + i + ".webp",
}));
