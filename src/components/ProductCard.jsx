function ProductCard({name,price,category}) {
    return (
        <div style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '1rem',
            margin: '8px',
            width: '200px',
            display: 'inline-block',
        }}>
            <h3>{name}</h3>
            <p>💰 ₹{price}</p>
            <p>📦 {category}</p>
            <button text="Add to Cart" color="blue" />
        </div>
    )
}

export default ProductCard;

// Reusable ProductCard component with props