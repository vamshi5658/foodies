package food.clone.food.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data 
@AllArgsConstructor 
@NoArgsConstructor 
public class foodrequest {
    private String name;
    private String description;
    private String category;
    private double price;
}
