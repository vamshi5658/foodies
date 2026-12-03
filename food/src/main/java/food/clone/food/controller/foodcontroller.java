package food.clone.food.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import food.clone.food.service.foodservice;
import food.clone.food.request.foodrequest;
import food.clone.food.request.foodresponse;
import lombok.AllArgsConstructor;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.ObjectMapper;

@RestController 
@AllArgsConstructor
@RequestMapping ("/api/food") 
@CrossOrigin("*")
public class foodcontroller {
    private final foodservice foodservice;
    @PostMapping 
    public foodresponse addfood(@RequestPart("food")String foodString,@RequestPart("file")MultipartFile file){
        ObjectMapper objectMapper=new ObjectMapper();
        foodrequest request=null;
        try{
            request=objectMapper.readValue(foodString, foodrequest.class);
        }
        catch(JacksonException e){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "invalid json format",e);
        }
        foodresponse response=foodservice.addfood(request,file);
        return response;
    }
    @GetMapping
        public List<foodresponse> readfoods(){
            return foodservice.readfoods();
        }
    @GetMapping ("{id}")
        public foodresponse readfood(@PathVariable String id){
            return foodservice.readfood(id);
        }
    @DeleteMapping("{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public boolean deletefood(@PathVariable String id){
        return foodservice.deletefood(id);
    }
}
