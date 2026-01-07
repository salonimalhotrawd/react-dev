import { useDispatch } from 'react-redux';
import {addCartItem} from '../utils/cartSlice';

import {CDN_URL,NO_AVAILABLE_IMG} from '../utils/constants';

const CategoryItemLayout = (items) => {

    const dispatchEvent = useDispatch();
    
    handleClickEvent = (data) => {
        const cartObj = {
            id : data.id,
            name: data.name,
            image: data.imageId,
            price: data.price ? data.price : data.defaultPrice
        };
        dispatchEvent(addCartItem(cartObj)); 
    }

    return(
        <div>
           <ul className="list-group">
                <li className="list-group-item">
                    <div className="list-first-section">
                        <span className="info-title">{items.data.card.info.name} </span>
                        <span className="info-price">Rs.{items.data.card.info.price ? (items.data.card.info.price/100) : (items.data.card.info.defaultPrice/100)}</span>
                    </div>
                    <div className="list-second-section">
                        <span className="info-desc">{items.data.card.info.description}</span>
                        <span className="list-img">
                            {
                                items?.data?.card?.info?.imageId ?
                                <img className="info-logo" src={CDN_URL + items.data.card.info.imageId} alt="img-name" /> :
                                <img className="info-logo" src={NO_AVAILABLE_IMG} alt="no-img" />

                            }
                        </span>
                        <span className="list-cart" onClick={() => handleClickEvent(items.data.card.info)}><i className="bi bi-plus-circle-fill"></i></span>
                    </div>
                </li>
             </ul>
        </div>
    )
};

export default CategoryItemLayout;