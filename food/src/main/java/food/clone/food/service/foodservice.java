package food.clone.food.service;

import food.clone.food.request.foodrequest;
import food.clone.food.request.foodresponse;
import java.util.List;
import org.springframework.web.multipart.MultipartFile;

public interface foodservice {
    String uploadFile(MultipartFile file);
    foodresponse addfood(foodrequest request,MultipartFile file);
    List<foodresponse> readfoods();
    foodresponse readfood(String id);
    boolean deletefile(String filename);
    boolean deletefood(String id);
}

