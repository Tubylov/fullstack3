import React, {useState} from 'react';
import Button from './Button';
import Basket from '../types/Basket';
import './ProductCard.css';

import { connect } from 'react-redux';
import setBasketListAction from '../store/actions/actionBasketList'

const ProductCard = ({name, price, poster, basketList, setBasketList}) => {
  
  function addProductInBasket(){
    basketList.push(new Basket(name, price, poster, 1))
    const products = []
    products.push(...basketList)
    setBasketList(products)
    setCountProduct(1)
  }

  const[countProduct, setCountProduct] = useState(0)

  return (
    <div className="ProductCard">
      <img src={ poster } alt='' />
      <p className="ProductCard__header">{ name }</p>
      <p className="ProductCard__price">{ price } руб</p>
      { countProduct > 0 ?
        <div className="ProductCard__controls">
          <Button collback={() => setCountProduct(countProduct - 1)}> - </Button>
          <div className="ProductCard__count">{ countProduct }</div>
          <Button collback={() => setCountProduct(countProduct + 1)}> + </Button>
        </div>
        : <Button collback={addProductInBasket}>Добавить в корзину</Button>
      }
    </div>
  );
}

function mapStateToProps(state){
  return {
    basketList: state.getBasketList.basketList
  }
}
function mapDispatchToProps(dispatch){
    return {
        setBasketList: basketList => {
            dispatch(setBasketListAction(basketList))
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ProductCard);
