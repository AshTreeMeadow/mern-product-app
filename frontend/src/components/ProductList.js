import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This calls your Express server
    axios.get('http://localhost:5000/api/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="d-flex justify-content-center mt-5">
      <div className="spinner-border text-primary" role="status"></div>
    </div>
  );

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">MERN Stack Product List</h2>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {products.map(product => (
          <div key={product._id} className="col">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h5 className="card-title font-weight-bold">{product.name}</h5>
                <p className="card-text text-success font-weight-bold">${product.price.toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {products.length === 0 && <p className="text-center mt-4">No products found. Add some to MongoDB!</p>}
    </div>
  );
}

export default ProductList;