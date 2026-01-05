import { useEffect } from "react"

import axios from "axios"
const FETCH_REQUEST="FETCH_REQUEST"
const FETCH_SUCCESS="FETCH_SUCCESS"
const FETCH_ERROR="FETCH_ERROR"


const initialState={
    loading:false,
    products:[],
    error:false
}

function fetchRequest(){
    return{
        type:FETCH_REQUEST
    }
}

function fetchSuccess(products){
    return{
        type:FETCH_SUCCESS,
        payload:products
    }
}
function fetchError(error){
    return{
        type:FETCH_ERROR,
        payload:error
    }
}


export function fetchProducts(){

    return (dispatch)=>{

        dispatch(fetchRequest)
 
        axios.get("https://fakestoreapi.com/products")
        .then((res)=>{console.log(res.data)
            const products=res.data.map((product)=>product.title)
            dispatch(fetchSuccess(products))
        }
    ).catch(error=>dispatch(fetchError(error.message)))
    }
    
}

const ProductReducer=(state=initialState,action)=>{

    switch(action.type){
       case FETCH_REQUEST:
        return {
            ...state,
            loading:true
        } 
        case FETCH_SUCCESS:
        return {
            ...state,
            loading:false,
            products:action.payload,
            error:false
        }
        case FETCH_ERROR:
        return {
            ...state,
            loading:false,
            error:action.payload
        }
        default:
            return state
    }
}



export default ProductReducer

