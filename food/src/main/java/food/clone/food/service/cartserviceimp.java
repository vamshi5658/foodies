package food.clone.food.service;

import java.util.HashMap;
import java.util.Optional;

import org.springframework.stereotype.Service;

import food.clone.food.entity.cartentity;
import food.clone.food.repository.cartrepository;
import food.clone.food.request.cartrequest;
import food.clone.food.request.cartresponse;
import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class cartserviceimp implements cartservice{
    public final cartrepository cartrepository;
    private final userservice userservice;
    @Override
    public cartresponse getcart() {
        String loggedInUserId = userservice.findById();
        cartentity entity = cartrepository.findByUserId(loggedInUserId)
                .orElseGet(() -> new cartentity(null,loggedInUserId, new HashMap<>()));
        return convertCartresponse(entity);
    }

    @Override
	public cartresponse addtocart(cartrequest request) {
        String loggedInUserId=userservice.findById();
        Optional<cartentity> cartOptional=cartrepository.findByUserId(loggedInUserId);
        cartentity entity=cartOptional.orElseGet(()->new cartentity(loggedInUserId,new HashMap<>()));
        HashMap<String,Integer> cartItems=entity.getItems();
        cartItems.put(request.getFoodId(),cartItems.getOrDefault(request.getFoodId(), 0)+1);
        entity.setItems(cartItems);
        entity=cartrepository.save(entity);
		return convertCartresponse(entity);
	}

    @Override
    public cartresponse removeitem(cartrequest request) {
        String loggedInUserId = userservice.findById();
        cartentity entity = cartrepository.findByUserId(loggedInUserId)
            .orElseThrow(()->new RuntimeException("cart not found"));
        HashMap<String, Integer> cartItems = entity.getItems();
        String foodId = request.getFoodId();
        Integer quantity = cartItems.get(foodId);
        if(quantity != null){
            if(quantity <= 1){
                cartItems.remove(foodId);
            } else {
                cartItems.put(foodId, quantity - 1);
            }
            entity = cartrepository.save(entity);
        }
        return convertCartresponse(entity);
    }

    @Override
    public void deletecart() {
        String loggedUser=userservice.findById();
        cartrepository.deleteByUserId(loggedUser);
    }

    private cartresponse convertCartresponse(cartentity cart){
        return cartresponse.builder()
                    .id(cart.getId())
                    .userid(cart.getUserId())
                    .items(cart.getItems())
                    .build();
    }
}
