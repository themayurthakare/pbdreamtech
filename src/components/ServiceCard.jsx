export default function ServiceCard({ service }) {
  return (
    <article className="card">
      <span className="card-icon">{service.icon}</span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </article>
  );
}