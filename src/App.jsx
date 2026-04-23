import { useState } from "react";
import Nav from "./components/Navbar/Nav";
import Cart from "./components/Cart/Cart";
import { Route, Routes } from "react-router-dom";
import AddProduct from "./components/Cart/Add-Product/AddProduct";

function App() {
    const [products,setProducts] = useState([
        {id:0,name:'Mobile',price:100,count:1},
        {id:1,name:'TV',price:200,count:1},
        {id:2,name:'Labtob',price:1000,count:1},
        {id:3,name:'Screen',price:400,count:1},
        {id:4,name:'Camera',price:500,count:1}
    ])
    const [background,setBackground] = useState(true);
    function increment(productId) {
        let newProducts = [...products];

        newProducts = newProducts.map((product) => {
            if (product.id == productId){
                product.count += 1;
            }
            return product;
        });

        setProducts(newProducts);
    }
    function decrement(productId) {
        let newProducts = [...products];

        newProducts = newProducts.map((product) => {
            if (product.id == productId){
                product.count -= 1;
            }
            return product;
        });

        setProducts(newProducts);
    }
    function reset(){
        let newProducts = [...products];

        newProducts = newProducts.map((product) => {
            product.count = 1;
            return product;
        })

        setProducts(newProducts);
    }
    function theme(){
        background == true ? setBackground(false) : setBackground(true);
    }
    function deleteProduct(deletedProductId){
        let newProducts = [...products];
        newProducts = newProducts.filter((product) => {return product.id != deletedProductId});
        setProducts(newProducts);
    }
    function emptyCart(){
        let newProducts = [...products];
        newProducts.splice(0);
        setProducts(newProducts);
    }
    function addProduct(productName,productPrice){
        let newProducts = [...products];
        newProducts.push({
            id: newProducts.length,
            count: 1,
            name: productName,
            price: productPrice
        });
        setProducts(newProducts);
    }
    return (
        <div className={background == true ? 'bg-white min-h-screen' : 'bg-black min-h-screen'}>
            <Nav productsCount={products.length}/>
            <Routes>
                <Route path="/" element={<Cart products={products} increment={increment} decrement={decrement} reset={reset} theme={theme} deleteProduct={deleteProduct} emptyCart={emptyCart}/>}/>
                <Route path="/add-product" element={<AddProduct addProduct={addProduct}/>}/>
            </Routes>
        </div>
    );
}

export default App;