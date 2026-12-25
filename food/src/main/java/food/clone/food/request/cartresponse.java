package food.clone.food.request;

import java.util.HashMap;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class cartresponse {
     private String id;
    private String userid;
    private HashMap<String,Integer> items=new HashMap<>();
}
