import { createContext, useEffect, useState } from "react";
import { fetchFoodList } from "../service/foodService.js";

export const StoreContext=createContext(null);
export const StoreContextProvider=(props)=>{
    const [foodList,setFoodList]=useState([]);
    const [foodListError,setFoodListError]=useState(false);
    const [isFoodListLoading,setIsFoodListLoading]=useState(true);
    
    useEffect(()=>{
        fetchFoodList()
            .then(setFoodList)
            .catch((error)=>{
                console.error("Failed to load food list:",error);
                setFoodListError(true);
            })
            .finally(()=>setIsFoodListLoading(false));
    },[]);
    const contextValue={foodList,foodListError,isFoodListLoading};
    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}