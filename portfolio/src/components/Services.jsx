import ServiceCard from './ServiceCard';
import services from '../data/services';
function Services() {
    return (
       <section>
        <h2>What I Build</h2>
        <div className="services-grid">{services.map((service) => (<ServiceCard title={service.title}
         description={service.description} />))}</div>
       </section>
    )
}

export default Services;