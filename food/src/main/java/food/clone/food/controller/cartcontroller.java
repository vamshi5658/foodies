package food.clone.food.controller;


import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import food.clone.food.request.cartrequest;
import food.clone.food.request.cartresponse;
import food.clone.food.service.cartservice;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/cart")
@AllArgsConstructor
public class cartcontroller {
    private final cartservice cartservice;

    @PostMapping
    public cartresponse addtocart(@RequestBody cartrequest request){
        String foodId=request.getFoodId();
        if(foodId==null || foodId.isEmpty()){
           throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "foodid not found");
        }
        return cartservice.addtocart(request);
    }

    @GetMapping
    public cartresponse getcart(){
        return cartservice.getcart();
    }
    @DeleteMapping
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletecart(){
        cartservice.deletecart();
    }
    @PostMapping("/remove")
    public cartresponse removefromcart(@RequestBody cartrequest request){
        String foodId=request.getFoodId();
        if(foodId==null || foodId.isEmpty()){
           throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "foodid not found");
        }
        return cartservice.removeitem(request);
    }
}
