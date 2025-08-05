function ProductList({ products, onAdd }) {
  return (
    <div className="product-card">
      <h2>Products</h2>
      {products.map((p) => (
        <div key={p.id}>
          <strong>{p.name}</strong> - ${p.price}{" "}
          <button onClick={() => onAdd(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
export default ProductList;
