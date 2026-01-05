import React, { useEffect, useState } from 'react';

const ProductSelector = () => {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState({});

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const toggleCheckbox = (id) => {
    setSelected(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div>
      <h2>Select Products</h2>
      {products.map(product => (
        <label key={product.id}>
          <input
            type="checkbox"
            checked={selected[product.id]}
            onChange={() => toggleCheckbox(product.id)}
          />
          {product.title}
        </label>
      ))}

      <h3>Selected Products:</h3>
      <ul>
        {products
          .filter(p => selected[p.id])
          .map(p => (
            <li key={p.id}>{p.title}</li>
          ))}
      </ul>
    </div>
  );
};

export default ProductSelector;
