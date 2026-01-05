import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/slices/ProductReducer';

function Products() {

  const productsData=useSelector(state=>state.Products)
  console.log(productsData.products);

  const dispatch=useDispatch();

  useEffect(()=>{
    dispatch(fetchProducts())
  },[])
  

  return (
    <div>
      {productsData.loading && <p>Loading... </p> }
      {!productsData.loading && productsData.error && <p>No Data Found</p>}
     <ul>
    {
      !productsData.loading && !productsData.error && productsData.products.map((product,i)=>{
        return  <li key={i}>
      
          {product}
        </li>
            
        
      })
    }
</ul>
    </div>
  )
}

export default Products



