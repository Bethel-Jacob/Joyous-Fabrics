
import { Link } from "react-router-dom";
import { site } from "../data/site";
import StorySection from "../components/StorySection";
import ValuesSection from "../components/ValuesSection";

const featured = [
  {
    name: "Ankara",
    description: "Bold, colourful prints for everyday wear and statement outfits.",
    image: "/images/campala-02.jpeg",
  },
  {
    name: "Shoes & Bags",
    description: "Matching shoes and bags to finish your look.",
    image: "/images/shoes & bags-02.jpg",
  },
  {
    name: "Lace",
    description: "Beautiful laces for weddings, parties and special days.",
    image: "/images/Lace-02.jpg",
  },
];

const inspiration = [
  {
    title: "Aso-oke for the big day",
    image: "/images/Aso-oke-03.jpg",
  },
  {
    title: "Ankara for everyday style",
    image: "/images/Ankara-02.jpg",
  },
  {
    title: "Ready-to-wear, ready to go",
    image: "/images/Ready-to-wear-01.jpeg",
  },
];

export default function HomePage() {
  const { hero, strip } = site;

  return (
    <>
      {/* Hero */}
      <section className="container hero">
        <div>
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 className="serif">{hero.title}</h1>
          <p className="muted">{hero.text}</p>

          <div className="row">
            <Link to="/products" className="btn">
              See Our Fabrics
            </Link>

            <Link to="/contact" className="link">
              Visit Our Store →
            </Link>
          </div>
        </div>

        <img src={hero.image} alt="Colourful fabrics and fashion" />
      </section>

      {/* Quick information */}
      <div className="strip">
        {strip.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      {/* Featured categories */}
      <section className="container section">
        <div className="between">
          <div>
            <span className="eyebrow">WE DEAL IN</span>
            <h2 className="serif">Something for every occasion</h2>
          </div>

          <Link to="/products" className="link">
            See all fabrics →
          </Link>
        </div>

        <div className="grid3">
          {featured.map((item) => (
            <article className="card" key={item.name}>
              <Link to="/products">
                <img src={item.image} alt={item.name} />
              </Link>

              <div className="card-body">
                <h3>{item.name}</h3>
                <p className="muted">{item.description}</p>
                <Link to="/products" className="link">
                  Learn more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Aso-oke promotion */}
      <StorySection />

      {/* Why choose us */}
      <ValuesSection />

      {/* Style inspiration */}
      <section className="container section">
        <span className="eyebrow">STYLE INSPIRATION</span>
        <h2 className="serif">Looks we love</h2>

        <div className="grid3">
          {inspiration.map((item) => (
            <article className="card" key={item.title}>
              <Link to="/products">
                <img src={item.image} alt={item.title} />
              </Link>

              <div className="card-body">
                <h3>{item.title}</h3>
                <Link to="/products" className="link">
                  See the collection →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Final call to action */}
      <section className="container section between cta">
        <div>
          <span className="eyebrow">VISIT US TODAY</span>
          <h2 className="serif">
            Home of quality fabrics, right here in Kubwa.
          </h2>
        </div>

        <Link to="/contact" className="btn">
          Contact Us
        </Link>
      </section>
    </>
  );
}
