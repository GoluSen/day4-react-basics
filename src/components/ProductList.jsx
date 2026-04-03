import ProductCard from "./ProductCard";

const Products = [
    { id: 1, name: 'Laptop', price: 50000, category: 'Electronics'},
    { id: 2, name: 'Phone', price: 20000, category: 'Electronics' },
    { id: 3, name: 'Shoes', price: 2000, category: 'Fashion' },
    { id: 4, name: 'Book', price: 500, category: 'Education' },
]

function ProductList() {
    return (
        <div>
        <h2>Products</h2>
        {Products.map(product =>(
            <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            />
        ))}
        </div>
    )
}

export default ProductList;