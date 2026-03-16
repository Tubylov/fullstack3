import React from 'react';
import Icons from './Icons';
import './BasketBox.css';

import { connect } from 'react-redux';

const BasketBox = ({basketList}) => {

  return (
    <div className="BasketBox">
        <Icons name={'basket'} />
        { basketList.length > 0 ?
            <p className="BasketBox__counter">{ basketList.length }</p>
            : null
        }
    </div>
  );
}

function mapStateToProps(state){
  return {
    basketList: state.getBasketList.basketList
  }
}

export default connect(mapStateToProps)(BasketBox);
