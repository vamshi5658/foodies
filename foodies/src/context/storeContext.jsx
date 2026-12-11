import { createContext, useEffect, useState } from "react";
import { fetchFoodList } from "../service/foodService.js";

export const StoreContext=createContext(null);
export const StoreContextProvider=(props)=>{
    const [foodList,setFoodList]=useState([]);
    const [foodListError,setFoodListError]=useState(false);
    const [isFoodListLoading,setIsFoodListLoading]=useState(true);
    const [quantities,setQuantities]=useState({});
    const increasequantity=(foodId)=>{
        setQuantities((prev)=>({...prev, [foodId]: (prev[foodId]||0)+1}));
    }
    
    const decreasequantity=(foodId)=>{
        setQuantities((prev)=>({...prev,[foodId]:prev[foodId]>0?prev[foodId]-1:0}));
    }
    useEffect(()=>{
        fetchFoodList()
            .then(setFoodList)
            .catch((error)=>{
                console.error("Failed to load food list:",error);
                setFoodListError(true);
            })
            .finally(()=>setIsFoodListLoading(false));
    },[]);
    const contextValue={foodList,foodListError,isFoodListLoading,increasequantity,decreasequantity,quantities};
    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}