import { Link } from 'react-router-dom';
import Buttons from './CartComponents/Buttons';
import CartItems from './CartComponents/CartItems';

function Cart({products,increment,decrement,deleteProduct,reset,theme,emptyCart}) {
  // console.log(products,increment,decrement,reset);
  var totalPrice = 0;
  for (let i = 0; i < products.length; i++){
    totalPrice += products[i].price * products[i].count;
  }
  return (
    <>
        <div className="my-10">
            <h1 className='text-center text-3xl font-extrabold my-5 text-lime-600'>Your Cart</h1>
            <Buttons reset={reset} theme={theme} emptyCart={emptyCart}/>
            {products.map((product) => (
                <CartItems product={product} key={product.id} increment={increment} decrement={decrement} deleteProduct={deleteProduct}/>
            ))}
            {products.length == 0? <h1 className='text-center text-3xl font-extrabold my-5 text-red-700'>The Cart Is Empty</h1> : <h1 className='text-center text-3xl font-extrabold my-5 text-lime-600'>Total Price is: {totalPrice}</h1>}
            <div className="text-center">
              <Link to='/add-product'><button className="btn btn-dash btn-info btn-lg">Add Product</button></Link>
            </div>
        </div>
    </>
  )
}

export default Cart