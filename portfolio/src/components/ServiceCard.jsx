function ServiceCard(props) {
    return (
        <div className="service-card">
            <h3>{props.title}</h3>
            <p>{props.description}</p>
        </div>
    )
}

export default ServiceCard;