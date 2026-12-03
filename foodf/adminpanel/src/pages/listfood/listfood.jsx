import React, { useCallback, useEffect, useState } from 'react';
import { deleteFood, getFoodList } from '../../services/foodservices';
import { toast } from 'react-toastify';

const ListFood = () => {
  const[list,setList]=useState([]);
  const fetchList = useCallback(async () => {
    try {
      const data = await getFoodList();
      setList(data);
    } catch (error) {
      console.error('Error fetching food list:', error);
      toast.error('Error while fetching food items');
    }
  }, []);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const removefood=async(foodId)=>{
      try {
          await deleteFood(foodId);
          toast.success('Food deleted');
          await fetchList();
      } catch (error) {
        console.error('Error deleting food:', error);
        toast.error('Error while deleting food');
      }
  }
  return (
    <div className="py-5 row justify-content-center">
      <div className="col-11 card">
        <table className='table'>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {
              list.map((item,index)=>{
                return(
                  <tr key={index}>
                    <td><img src={item.imageUrl} alt="" height={50} width={50}/></td>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>&#8377;{item.price}</td>
                    <td className='text-danger'>
                      <i className='bi bi-x-circle-fill' onClick={()=>removefood(item.id)}></i>
                    </td>
                  </tr>
                )
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListFood;