export const site = {
  brand: "Joyous Fabrics & More",
  tagline: "Home of Quality Fabrics!",
  address: "F01 Building Material Market, Kubwa, Abuja",
  city: " kubwa, Abuja, Nigeria", phone: "+234 803 700 2118 · +234 703 370 4475", email: "",
  hours: "Call us to confirm opening hours",

  nav: 
  [{ label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Our Fabrics", to: "/products" },
    { label: "Contact Us", to: "/contact" }],

  footerNav:
  [{ label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Our Fabrics", to: "/products" },
    { label: "Contact Us", to: "/contact" }],

  hero: {
  eyebrow: "HOME OF QUALITY FABRICS",
  title: "Step in with joy, step out in style.",
  text: "Quality Ankara, lace, adire, campala and aso-oke, plus shoes, bags, ready-to-wear and fashion accessories, all in one store in Kubwa, Abuja.",
  image: "/images/hero.jpeg",
},

  strip: 
  ["Quality fabrics",
    "Kubwa, Abuja",
    "Call 08037002118"],

  story:
  { title: "Quality you can trust",
    text: "Weddings, engagements, birthdays and family aso-ebi. come and pick from rich, hand-woven aso-oke in the colours you love.",
    image: "/images/aso-oke-01.jpg" },

  values: [
    { title: "Quality you can trust",
      text: "Every fabric is choosen for its feel, finish and lasting colour." },

    { title: "So much in one place",
      text: "Fabrics, shoes, bag, ready-to-wear and accessories under one roof." },

    { title: "Friendly help",
      text: "Tell us what you're sewing and we'll help you choose the right fabric and colour." },
  ],

 testimonials: [] as { quote: string; author: string; place: string }[],

  about:
  { title: "Quality fabrics. Joyful style.",
    paragraphs: [
      "Joyous Fabrics & More is fabric and fashion store at F01 Building Material Market, Kubwa, Abuja. We are the home of quality fabrics: Ankara, lace, adire, campala and aso-oke, along with shoes and bags, ready-to-wear and fashion accessories.",
       "Whether you're dressing for a wedding, an owambe, church, work or everyday life, we help you find the right fabric, colour and finishing touches. Our promise is simple: step in with joy, step out in style",
      ] },
};
