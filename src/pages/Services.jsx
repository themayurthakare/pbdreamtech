import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

export default function Services() {
  return (
    <section className="section container">
      <div className="section-heading">
        <span className="eyebrow">Our services</span>
        <h1>Support for learning and building</h1>
        <p>Explore how PB DreamTech can help you.</p>
      </div>
      <div className="card-grid">
        {services.map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>
    </section>
  );
}