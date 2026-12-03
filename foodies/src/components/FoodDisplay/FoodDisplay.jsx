import React, { useContext } from 'react'
import { StoreContext } from '../../context/storeContext';
import FoodItem from '../foodItem/foodItem';

const FoodDisplay = () => {
  const {foodList}=useContext(StoreContext);
  return (
    <div className="container">
      <div className="row">
        {foodList.length>0 ? (
          foodList.map((food)=>(
            <FoodItem
              key={food.id}
              name={food.name}
              description={food.description}
              price={food.price}
              imageUrl={food.imageUrl}
            />
          ))
        ) : (
          <div className="text-center mt-4">
            <h4>
              No food found
            </h4>
          </div>
        )
      }
      </div>
    </div>
  )
}

export default FoodDisplay;