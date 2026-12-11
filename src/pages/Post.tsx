import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { posts } from "../data/posts";
import { longDate } from "../utils/format";
import PostCard from "../components/PostCard";
import NotFound from "./NotFound";

export default function Post() {
  const { slug } = useParams();
  const post = posts.find(p => p.slug === slug);
  const [copied, setCopied] = useState(false);
  if (!post) return <NotFound />;
  const copy = async () => { try { await navigator.clipboard.writeText(location.href); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {} };
  return (
    <article className="container section narrow-wide">
      <Link to="/journal" className="small">← All stories</Link>
      <span className="eyebrow block">{post.category} / {longDate(post.date)}</span>
      <h1 className="serif">{post.title}</h1>
      <p className="small">By {post.author} · {post.readTime} min read</p>
      <img className="main-img" src={post.image} alt="" />
      {post.body.map((b, i) => <div key={i}>{b.heading && <h2 className="serif">{b.heading}</h2>}<p>{b.text}</p></div>)}
      <button className="link" onClick={copy}>{copied ? "Link copied" : "Copy share link →"}</button>
      <h2 className="serif">Related stories</h2>
      <div className="grid3">{posts.filter(p => p.slug !== post.slug).slice(0, 6).map(p => <PostCard key={p.slug} post={p} />)}</div>
    </article>
  );
}
