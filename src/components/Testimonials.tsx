import { site } from "../data/site";

export default function Testimonials() {
  if (!site.testimonials.length) return null;

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">KIND WORDS</span>
        <div className="grid">
          {site.testimonials.map((t, index) => (
            <article key={index}>
              <blockquote className="serif quote">“{t.quote}”</blockquote>
              <p className="small">{t.author} · {t.place}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}