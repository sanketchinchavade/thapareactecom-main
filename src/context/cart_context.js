import {createContext, useReducer, useContext, useEffect} from 'react'

import reducer from "../reducer/cartReducer";


const CartContext = createContext();

const getLocalCartData = () => {
    let localCartData = localStorage.getItem("thapaCart");
    // if (!localCartData) {
    //         return [];
    // } else {
    //     return JSON.parse(localCartData); 
    // }

    const parsedData = JSON.parse(localCartData);
    if(!Array.isArray(parsedData)) return []; 
    return parsedData;
};
 
const initialState =  {
    // cart:[],
    cart : getLocalCartData(),
    total_item: "",
    total_price:"",
    shipping_fee:50000,
};

const CartProvider = ({children}) => {
      const [state, dispatch ] = useReducer(reducer, initialState )

    const addToCart = (id, amount, product ) => {
        dispatch({type:"ADD_TO_CART", payload:{id, amount, product}});
    };
     
    /****************** INCREMENT AND DECREMENT THE PRODUCT *****************/

    const setIncrement = (id) => {
          dispatch({type:"SET_INCREMENT", payload:id});
    }
     const setDecrement  = (id) => {
         dispatch({type:"SET_DECREMENT", payload:id});
    }

    const removeItem = (id) => {
              dispatch({type:"REMOVE_ITEM", payload:id});
    }

 const clearCart = () => {
              dispatch({type:"CLEAR_CART"});
    }


    // To add data in LocalStorage

    useEffect(()=> {
        // dispatch({type:"CART_TOTAL_ITEMS"});

        // dispatch({type:"CART_TOTAL_PRICE"});

          dispatch({type:"CART_ITEM_PRICE_TOTAL"});

        localStorage.setItem("thapaCart", JSON.stringify(state.cart));
    }, [state.cart])

  /****/

  return <CartContext.Provider value={{...state, addToCart, removeItem,clearCart, setIncrement, setDecrement }}>
        {children}
    </CartContext.Provider>;
};

const useCartContext = () => {
     return useContext(CartContext);
}
export {CartProvider, useCartContext};


