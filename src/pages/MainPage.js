import React from 'react';
import ProductCard from '../components/ProductCard';
import Product from '../types/Product';
import './Page.css';

const MainPage = () => {

  const products = [
    new Product('Товар 1', 15839, ''),
    new Product('Товар 2', 1736, ''),
    new Product('Товар 3', 152, ''),
    new Product('Товар 4', 16943, ''),
    new Product('Товар 5', 7841, ''),
  ]

  return (
    <div className="Page">
      <div className="ProductList">
        {
          products.map(item => <ProductCard
                                  key={item.name} 
                                  name={item.name} 
                                  price={item.price}
                                  poster={item.poster}
                                />)
        }
      </div>
    </div>
  );
}

export default MainPage;
