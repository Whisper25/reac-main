
import { PropTypes } from 'prop-types';
const CartItem = () => {
    const {
        product: {title, price, quantityInCart },
      } = props;
    return (
        <div>
            <li >
                {title} quantity in cart = {quantityInCart} price total= {price*quantityInCart}
            </li>
        </div>
    );
}
CartItem.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number,
  }),
  quantityInCart: PropTypes.func
};
export default CartItem;
