import { createContext, useCallback, useEffect, useState } from "react";
import { fetchFoodList } from "../service/foodService.js";
import axios from "axios";

export const StoreContext=createContext(null);
export const StoreContextProvider=(props)=>{
    const [foodList,setFoodList]=useState([]);
    const [foodListError,setFoodListError]=useState(false);
    const [isFoodListLoading,setIsFoodListLoading]=useState(true);
    const [quantities,setQuantities]=useState({});
    const [token,setToken]=useState(() => localStorage.getItem("token") || "");
    const increasequantity=async(foodId)=>{
        setQuantities((prev)=>({...prev, [foodId]: (prev[foodId]||0)+1}));
        await axios.post('http://localhost:8080/api/cart',{foodId},{headers:{Authorization:`Bearer ${token}`}});
    }
    
    const decreasequantity=async(foodId)=>{
        setQuantities((prev)=>({...prev,[foodId]:prev[foodId]>0?prev[foodId]-1:0}));
        await axios.post('http://localhost:8080/api/remove',{foodId},{headers:{Authorization:`Bearer ${token}`}});
    }
    const loadData=useCallback(async(token)=>{
        const response=await axios.get('http://localhost:8080/api/cart', {headers:{Authorization:`Bearer ${token}`}});
        setQuantities(response.data.items);
    },[]);
    useEffect(()=>{
        fetchFoodList()
            .then(setFoodList)
            .catch((error)=>{
                console.error("Failed to load food list:",error);
                setFoodListError(true);
            })
            .finally(()=>setIsFoodListLoading(false));
    },[]);
    useEffect(()=>{
        if(token){
            loadData(token).catch((error)=>{
                console.error("Failed to load cart:",error);
            });
        }
    },[token,loadData]);
    const contextValue={foodList,foodListError,isFoodListLoading,increasequantity,decreasequantity,quantities,token,setToken};
    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}