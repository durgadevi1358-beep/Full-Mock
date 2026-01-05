import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../stateMnage/productsReduce';

function Productss() {
    const productsData=useSelector((state)=>state.Products)
    console.log(productsData);
    const dispatch=useDispatch();

    useEffect(()=>{
        dispatch(fetchProducts())
    },[])

  return (
    <div>
        {productsData && productsData.loading &&<p> Loading...</p>}
        {!productsData.loading && productsData.error && <p>{productsData.error}</p> }
        <ul>
            {productsData.products.length!==0 && productsData.products.map((product,i)=>{
                return <li key={i}>

                    {product}
                </li>
            })}
        </ul>
    </div>
  )
}

export default Productss


