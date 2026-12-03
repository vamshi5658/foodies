package food.clone.food.repository;

import food.clone.food.entity.foodentity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository 
public interface foodrepository extends MongoRepository<foodentity,String>{
    
}
