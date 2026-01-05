import React from 'react'

function ProductCard({product}) {
  return (
    <div className='p-2 w-64 rounded m-2 shadow-xl'>
        <img className='w-32 h-32 rounded' src={product.thumbnail} />
        <p>{product.title}</p>
        <p><span>{product.price}</span> <span>{product.rating}</span></p>
    </div>
  )
}

export default ProductCard