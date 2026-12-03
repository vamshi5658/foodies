import axios from "axios";
const API_URL='http://localhost:8080/api/food';
export const addfood=async(foodData,image)=>{
    const formData=new FormData();
        formData.append('food',JSON.stringify(foodData));
        formData.append('file',image);
    try {
         await axios.post(API_URL, formData, {headers:{"Content-Type":"multipartfile/form-data"}});
    } catch (error) {
        console.log("Error",error)
        throw error;
    }
}
export const getFoodList=async()=>{
   try {
     const response=await axios.get(API_URL);
     return response.data;
   } catch (error) {
     console.log('error fetching data');
     throw error;
   }
}
export const deleteFood=async(foodId)=>{
    try {
        await axios.delete(`${API_URL}/${foodId}`);
    } catch (error) {
        console.log('error while deleting');
        throw error;
    }
}

