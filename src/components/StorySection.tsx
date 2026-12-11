
import { Link } from "react-router-dom";
import { site } from "../data/site";

export default function StorySection() {
  const { story } = site;

  return (
    <section className="story">
      <img
        src={story.image}
        alt="Aso-oke fabrics for special celebrations"
      />

      <div>
        <span className="eyebrow">FOR YOUR BIG DAY</span>

        <h2 className="serif">{story.title}</h2>

        <p>{story.text}</p>

        <Link to="/contact" className="btn ghost">
          Enquire Now
        </Link>
      </div>
    </section>
  );
}
