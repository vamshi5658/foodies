package food.clone.food.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document(collection="food")
@Data 
@Builder 
@AllArgsConstructor 
@NoArgsConstructor 
public class foodentity {
    @Id 
    private String id;
    private String name;
    private String description;
    private String category;
    private double price;
    private String imageUrl;
}
