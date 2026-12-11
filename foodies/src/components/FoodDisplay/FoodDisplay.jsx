import React, { useContext } from 'react'
import { StoreContext } from '../../context/storeContext';
import FoodItem from '../foodItem/foodItem';

const FoodDisplay = ({category,searchText}) => {
  const {foodList}=useContext(StoreContext);
  const filterfood=foodList.filter(food=>(
    (category==='All'||food.category===category) && food.name.toLowerCase().includes(searchText.toLowerCase())
  ));
  return (
    <div className="container">
      <div className="row">
        {filterfood.length>0 ? (
          filterfood.map((food)=>(
            <FoodItem
              key={food.id}
              id={food.id}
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