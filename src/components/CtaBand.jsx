import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
export default function CtaBand({ title = 'Let’s talk about your home', text = 'Tell us a little about your property and we’ll be in touch to discuss the next steps.' }) {
  return (
    <section className="band">
      <Reveal className="wrap band-in">
        <h2>{title}</h2><p>{text}</p>
        <Link to="/quote" className="btn btn-gold">Request a Home Quote</Link>
      </Reveal>
    </section>
  );
}
