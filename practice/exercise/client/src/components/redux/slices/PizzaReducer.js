
const PIZZA_ORDER="PIZZA_ORDER"

const initialState={

    pizzaBase:100
}

export function pizzaOrder(number){
    return{
        type:PIZZA_ORDER ,
        payload:number
       }
}

const PizzaReducer = (state=initialState,action)=>{

    switch(action.type){
        case PIZZA_ORDER :
            return{
                ...state,
                pizzaBase: state.pizzaBase-action.payload
            }

         default:
            return state;  
        }


}

export default PizzaReducer


