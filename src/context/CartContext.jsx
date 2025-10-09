import { createContext, useEffect, useState } from "react";
import Product from "../components/Product";


export const cartContext=createContext()


export function CartProvider({children}){
   let [products ,setProducts]=useState([])
   let [cart,setCart]=useState([])

    useEffect(()=>{
 getData()
    },[])
    async function getData() {
        let res=await fetch("https://fakestoreapi.com/products")
        let data=await res.json()
        setProducts(data)
        
    }
    function addToCart(product){
        setCart([...cart,product])
        

    }
    function removeFromCart(id){
        let filteredCart=cart.filter((p)=>{
            if(p.id!=id){
                return p
            }
        })
        setCart(filteredCart)

    }

    return <cartContext.Provider value={{products,cart,addToCart,removeFromCart}} >
        {children}
    </cartContext.Provider>
    
}