package food.clone.food.service;
import food.clone.food.request.userrequest;
import food.clone.food.request.userresponse;

public interface userservice {
    userresponse registeruser(userrequest request);
    String findById();
} 
