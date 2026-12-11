import { useState } from "react";
import { posts } from "../data/posts";
import PostCard from "../components/PostCard";
import FilterTabs from "../components/FilterTabs";

const tabs = ["All", "Stories", "Insights"] as const;
const STEP = 6;

export default function Journal() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [shown, setShown] = useState(STEP);
  const list = posts.filter(p => tab === "All" || p.category === tab);
  return (
    <section className="container section">
      <span className="eyebrow">The journal</span>
      <h1 className="serif">A little inspiration. A fresh perspective.</h1>
      <FilterTabs options={tabs} value={tab} onChange={t => { setTab(t); setShown(STEP); }} />
      <div className="grid3">{list.slice(0, shown).map(p => <PostCard key={p.slug} post={p} />)}</div>
      {shown < list.length && <div className="center"><button className="btn" onClick={() => setShown(s => s + STEP)}>Load more stories</button></div>}
    </section>
  );
}
