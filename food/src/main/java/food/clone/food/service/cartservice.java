package food.clone.food.service;

import food.clone.food.request.cartrequest;
import food.clone.food.request.cartresponse;

public interface cartservice {
     cartresponse addtocart(cartrequest foodId);
     cartresponse getcart();
     void deletecart();
     cartresponse removeitem(cartrequest request);
}
