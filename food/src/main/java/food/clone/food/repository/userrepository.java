package food.clone.food.repository;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import food.clone.food.entity.userentity;
import java.util.Optional;

@Repository
public interface userrepository extends MongoRepository<userentity, String> {
    Optional<userentity> findByEmail(String email);
}

