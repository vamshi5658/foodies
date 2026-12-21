import React from 'react';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { fetchFoodDetails } from '../../service/foodService';
import { useContext } from 'react';
import { StoreContext } from '../../context/storeContext.jsx';
import { useNavigate } from 'react-router-dom';


const FoodDetails = () => {
    const {id}=useParams();
    const[data,setData]=useState({});
    const {increasequantity} = useContext(StoreContext);
    const navigate=useNavigate();

    
    useEffect(()=>{
        const loadFoodDetails=async()=>{
            const fooddata=await fetchFoodDetails(id);
            setData(fooddata);
        }
        loadFoodDetails();
    },[id]);
    const addToCart=()=>{
        increasequantity(data.id);
        navigate('/cart');
    }

    return (
   <section className="py-5">
            <div className="container px-4 px-lg-5 my-5">
                <div className="row gx-4 gx-lg-5 align-items-center">
                    <div className="col-md-6"><img className="card-img-top mb-5 mb-md-0" src={data.imageUrl} alt="..." height={500}/></div>
                    <div className="col-md-6">
                        <h1 className="display-5 fw-bolder">{data.name}</h1>
                        <div className="fs-5 mb-5">
                            <span>&#8377;{data.price}</span>
                        </div>
                        <p className="lead">{data.description}</p>
                        <div className="d-flex">
                            <button className="btn btn-outline-dark flex-shrink-0" type="button" onClick={addToCart}>
                                <i className="bi-cart-fill me-1"></i>
                                Add to cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
  )
}

export default FoodDetails;