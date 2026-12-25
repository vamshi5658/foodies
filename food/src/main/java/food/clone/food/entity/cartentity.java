package food.clone.food.entity;

import java.util.HashMap;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Document(collection="cart")
@Builder
public class cartentity {
    @Id
    private String id;
    private String userId;
    private HashMap<String,Integer> items=new HashMap<>();
    public cartentity(String userId, HashMap<String,Integer> items){
        this.userId=userId;
        this.items=items;

    }
}
