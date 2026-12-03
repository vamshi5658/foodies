import React, { useState } from 'react';
import { assets } from '../../assets/assets';
import { toast } from 'react-toastify';
import { addfood } from '../../services/foodservices';

const AddFood = () => {
    const[image,setImage]=useState(false)
    const[data,setData]=useState({
        name:'',
        description:'',
        category:'',
        price:''
    });
    const onChangeHandler=(event)=>{
        const name=event.target.name;
        const value=event.target.value;
        setData(data=>({...data,[name]: value}));
    }
    const onSubmitHandler=async (event)=>{
        event.preventDefault();
        if(!image){
            toast.error('select an image');
            return
        }
        
        try {
          await addfood(data,image)
           toast.success('food added successfully');
           setData({name:'', description:'', category:'', price:''});
           setImage(null);
        } catch (error) {
            toast.error('error addding food');
        }

    }
  return (
    <div>
      <section>
        <h2>Add food</h2>
        <form onSubmit={onSubmitHandler}>
          <div>
            <label htmlFor="filename">Image</label>
            <img src={image ? URL.createObjectURL(image):assets.images} alt="Food preview" height={50} width={50}/>
            <input type="file" id="filename" name="filename" required hidden onChange={(e)=> setImage(e.target.files[0])}/>
          </div>

          <div>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required onChange={onChangeHandler} value={data.name}/>
          </div>

          <div>
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" required onChange={onChangeHandler} value={data.description}/>
          </div>

          <div>
            <label htmlFor="category">Category</label>
            <select name="category" id="category" required onChange={onChangeHandler} value={data.category}>
              <option value="" disabled>Select a category</option>
              <option value="Biryani">Biryani</option>
              <option value="Pizza">Pizza</option>
              <option value="Burger">Burger</option>
              <option value="Cake">Cake</option>
              <option value="Icecream">Icecream</option>
            </select>
          </div>

          <div>
            <label htmlFor="price">Price</label>
            <input type="number" name="price" id="price" min="0" required onChange={onChangeHandler} value={data.price}/>
          </div>

          <button type="submit">Save</button>
        </form>
      </section>
    </div>
  )
}

export default AddFood;