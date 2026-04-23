import React from 'react'

function CartItems({product:{name,price,count,id},increment,decrement,deleteProduct}) {
  
    
  return (
    <>
        <div className="flex flex-col sm:flex-row justify-around align-items bg-slate-500 text-white text-lg my-3 p-3 mx-5 md:mx-20 rounded-lg">
            <div className="flex flex-col sm:flex-row gap-4 text-center">
                <h2>{name}</h2>
                <h2>Price : <span className='text-xl font-bold text-lime-400'>{price}$</span></h2>
                <h2>Count : <span className='text-xl font-bold text-lime-400'>{count}</span></h2>
            </div>
            <div className="flex gap-4 flex-col sm:flex-row">
                <button onClick={() => increment(id)} className='px-2 py-1 bg-green-600 rounded-lg'>+</button>
                <button disabled={count > 1 ? false : true} onClick={()=>decrement(id)} className='px-2 py-1 bg-yellow-500 rounded-lg'>-</button>
                <button onClick={() => deleteProduct(id)} className='px-2 py-1 bg-red-600 rounded-lg'>delete</button>
            </div>
            <div className="text-center">
                <h2>Total: <span className='text-xl font-bold text-lime-400'>{count * price}</span></h2>
            </div>
        </div>
    </>
  )
}

export default CartItems