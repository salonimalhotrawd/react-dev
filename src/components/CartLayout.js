import { useDispatch, useSelector } from "react-redux";
import { CDN_URL } from '../utils/constants';
import { clearCartItem } from "../utils/cartSlice";

const CartLayout = () => {

    const dispatchEvent = useDispatch();
    const cartItems = useSelector((store) => store.cart.items);

    let sumofTotalItems = cartItems?.reduce((acc, next) => {
        const price = next.price / 100;
        return acc + price;
    }, 0);


    const handleClickEvent = () => {
        console.warn('Anmol');
        dispatchEvent(clearCartItem()); 
    };

    return (
        <div className="cart-table container">
            <span className="cart-title">Cart Page</span>
            {
                cartItems.length === 0 ?
                    <div className="alert alert-warning">
                        No Cart Data Found
                    </div> :
                    <div className="cart-table-layout">
                        <table className="table table-bordered table-hover">
                            <thead>
                                <tr>
                                    <th scope="col"></th>
                                    <th scope="col" colSpan="2"></th>
                                    <th scope="col">Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartItems.map((cat, index) =>
                                    <tr key={cat.index}>
                                        <th scope="row">{index + 1}</th>
                                        <td>
                                            <span className="cart-list">
                                                <img className="cart-logo" src={CDN_URL + cat.image} alt="img" />
                                            </span>
                                        </td>
                                        <td>
                                            <span className="cat-name">{cat.name}</span>
                                        </td>
                                        <td>Rs. {cat.price / 100}</td>
                                    </tr>
                                )}
                                <tr>
                                    <td colSpan="4">
                                        <div className="alert alert-success">
                                            Total Cart Price: Rs.{sumofTotalItems}
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <button className="lgn-btn btn btn-primary" onClick={() => handleClickEvent()}>Clear Cart</button>
                    </div>
            }
        </div>
    )
};

export default CartLayout;