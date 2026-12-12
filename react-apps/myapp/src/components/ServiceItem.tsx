function ServiceItem(props: any) {
    let { title, category, price, rating, description } = props.item;
    return (<div className="col-4">
        <div className="border p-3 rounded shadow-sm h-100">
            <h3>{title}</h3>
            <p>Category: {category}</p>
            <p>Price: {price}</p>
            <p>Ratings: {rating}<i className="bi bi-star-fill text-warning"></i></p>
            <p>{description}</p>
            <button className="btn btn-primary">Book</button>
        </div>
    </div>)
}

export default ServiceItem;