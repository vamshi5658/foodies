package food.clone.food.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import food.clone.food.request.userrequest;
import food.clone.food.request.userresponse;
import food.clone.food.service.userservice;
import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
@RequestMapping("/api")
public class usercontroller {
    private final userservice service;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED) 
    public userresponse register(@RequestBody userrequest request){
        userresponse response=service.registeruser(request);
        return response;
    }
}
