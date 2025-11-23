import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import PaymentButton from './PaymentButton';

const App = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:3000/api/product/get-Item')
      .then(response => {
        console.log("API response:", response.data);

        // backend returns: { message: "...", data: [...] }
        setProducts(response.data.data);
      })
      .catch(error => {
        console.error("Error fetching products:", error);
      });
  }, []);

  const formatPrice = (price) => {
    if (!price || typeof price.amount !== 'number') return '—';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: price.currency || 'INR'
    }).format(price.amount);
  };

  const placeholderImage = "https://via.placeholder.com/600x400?text=No+Image";

  return (
    <div className="app">
      <h1>Products</h1>

      <div className="grid">
        {products.map((p) => (
          <article key={p._id} className="card">
            <div className="imgWrap">
              <img src={p.image || placeholderImage} alt={p.name} />
            </div>

            <div className="info">
              <h2>{p.name}</h2>
              <p className="desc">{p.description}</p>

              <div className="meta">
                <div className="price">{formatPrice(p.price)}</div>
                <PaymentButton/>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default App;
