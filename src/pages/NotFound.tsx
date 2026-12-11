import { Link } from "react-router-dom";
export default function NotFound() {
  return <section className="container section center"><h1 className="serif">We couldn’t find that page.</h1><Link to="/" className="btn">Back to home</Link></section>;
}
