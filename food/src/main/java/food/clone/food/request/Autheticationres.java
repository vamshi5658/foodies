package food.clone.food.request;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class Autheticationres {
    private String email;
    private String token;
}
