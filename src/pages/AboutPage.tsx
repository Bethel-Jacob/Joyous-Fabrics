
import { Link } from "react-router-dom";
import { site } from "../data/site";
import StorySection from "../components/StorySection";
import ValuesSection from "../components/ValuesSection";
import Testimonials from "../components/Testimonials";

export default function AboutPage() {
  return (
    <>
      <section className="container section about-intro">
        {/* Image on the left */}
        <div className="about-image">
          <img
            src="/images/About Us-01.jpeg"
            alt="Joyous Fabrics and More"
          />
        </div>

        {/* Text on the right */}
        <div className="about-copy">
          <span className="eyebrow">ABOUT US</span>

          <h1 className="serif">{site.about.title}</h1>

          {site.about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      <StorySection />
      <ValuesSection />
      <Testimonials />

      <section className="container section between cta">
        <div>
          <span className="eyebrow">Make your next move</span>
          <h2 className="serif">Let's make something good</h2>
        </div>

        <Link to="/products" className="btn">
          Discover more
        </Link>
      </section>
    </>
  );
}
