
const BURGER_ORDER ="BURGER_ORDER "

const initialState={

    burgerBase:200
}

export  function burgerOrder(){
    return{
        type:BURGER_ORDER    
    }
}

const BurgerReducer = (state=initialState,action)=>{

    switch(action.type){
        case BURGER_ORDER  :
            return{
                ...state,
                burgerBase: state.burgerBase-1
            }

         default:
            return state;  
        }


}

export default BurgerReducer


