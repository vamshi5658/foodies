package food.clone.food.service;

import java.io.IOException;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import food.clone.food.entity.foodentity;
import food.clone.food.repository.foodrepository;
import food.clone.food.request.foodrequest;
import food.clone.food.request.foodresponse; 
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectResponse;
@Service 

public class foodserviceimp implements foodservice {
    @Autowired 
    private S3Client s3Client;
    @Autowired 
    private foodrepository foodrepository;
    @Value("${aws.s3.bucketname}")
    private String bucketname;

    @Override
    public String uploadFile(MultipartFile file) {
        String fileext=file.getOriginalFilename().substring(file.getOriginalFilename().lastIndexOf(".")+1);
        String key=UUID.randomUUID().toString()+"."+fileext;
        try {
            PutObjectRequest putObjectRequest=PutObjectRequest.builder()
            .bucket(bucketname)
            .key(key)
            .acl("public-read")
            .contentType(file.getContentType())
            .build();
            PutObjectResponse response=s3Client.putObject(putObjectRequest, RequestBody.fromBytes(file.getBytes()));
            if(response.sdkHttpResponse().isSuccessful()){
                return "https://"+bucketname+".s3.amazonaws.com/"+key;
            }
            else{
                throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"fail to upload image");
            }
        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"Failed to upload file",e);
        }
    }
    @Override 
    public foodresponse addfood(foodrequest request,MultipartFile file){
        foodentity newentity=converttoEntity(request);
        String imageUrl=uploadFile(file);
        newentity.setImageUrl(imageUrl);
        newentity=foodrepository.save(newentity);
        return converttoResponse(newentity);
    }
    @Override
    public List<foodresponse> readfoods(){
        List<foodentity> entities=foodrepository.findAll();
        return entities.stream().map(object->converttoResponse(object)).collect(Collectors.toList());
    }
    @Override 
    public foodresponse readfood(String id){
        foodentity entity = foodrepository.findById(id)
            .orElseThrow(() -> new RuntimeException("food not found with that id"));
        return converttoResponse(entity);
    }
    @Override 
    public boolean deletefile(String filename){
        DeleteObjectRequest deleteobjectrequest=DeleteObjectRequest.builder()
        .bucket(bucketname)
        .key(filename)
        .build();
        s3Client.deleteObject(deleteobjectrequest);
        return true;
    }
    @Override 
    public boolean deletefood(String id){
        foodresponse response=readfood(id);
        String imgurl=response.getImageUrl();
        String filename=imgurl.substring(imgurl.lastIndexOf("/")+1);
        if(deletefile(filename)){
            foodrepository.deleteById(id);
        }
        return true;
    }
    private foodentity converttoEntity(foodrequest request){
        return foodentity.builder()
        .name(request.getName())
        .description(request.getDescription())
        .category(request.getCategory())
        .price(request.getPrice())
        .build();
    }
    private foodresponse converttoResponse(foodentity entity){
        return foodresponse.builder()
        .id(entity.getId())
        .name(entity.getName())
        .description(entity.getDescription())
        .category(entity.getCategory())
        .price(entity.getPrice())
        .imageUrl(entity.getImageUrl())
        .build();
    }
}
