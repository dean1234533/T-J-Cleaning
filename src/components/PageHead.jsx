export default function PageHead({ eyebrow, title, text }) {
  return (
    <section className="pagehead"><div className="wrap">
      <p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{text}</p>
    </div></section>
  );
}
