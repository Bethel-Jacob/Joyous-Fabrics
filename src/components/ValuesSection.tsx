
import { site } from "../data/site";

export default function ValuesSection() {
  return (
    <section className="container section">
      <span className="eyebrow">WHY CHOOSE US</span>

      <h2 className="serif">
        Why our customers keep coming back
      </h2>

      <div className="grid3">
        {site.values.map((value) => (
          <div key={value.title}>
            <h3>{value.title}</h3>
            <p className="muted">{value.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
