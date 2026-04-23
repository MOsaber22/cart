import { useState } from "react"
import { Link } from "react-router-dom"

const AddProduct = ({addProduct}) => {
  const [productName,setProductName] = useState('');
  const [productPrice,setProductPrice] = useState(0);

  function validateInputs(){
    const name = productName.trim();
    const price = +productPrice;
    
    if (!name) {
      alert('Please enter a product name.');
      return;
    }
    if (price <= 0) {
      alert('Please enter a valid positive price.');
      return;
    }
    
    addProduct(name, price);
  }
  return (
    <div>
      <div className="flex flex-col justify-center items-center my-20 gap-10">
        <h1 className="text-3xl font-extrabold text-center">Add New Product To Your Cart</h1>
        <div className="">
          <input value={productName} onChange={(e) => {setProductName(e.target.value)}} type="text" placeholder="product name" className="input input-info input-lg"/>
        </div>
        <div className="">
          <input value={productPrice} onChange={(e) => {setProductPrice(e.target.value)}} type="number" placeholder="product price" className="input input-info input-lg" />
        </div>
        <div className="">
          <Link to='/'><button onClick={validateInputs} className="btn btn-outline btn-success btn-lg" >Add To Cart</button></Link>
        </div>
      </div>
    </div>
  )
}

export default AddProduct