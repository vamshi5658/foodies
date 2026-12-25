package food.clone.food.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import food.clone.food.entity.cartentity;

@Repository
public interface cartrepository extends MongoRepository<cartentity,String>{
    Optional<cartentity> findByUserId(String userId);
    void deleteByUserId(String userId);
}
