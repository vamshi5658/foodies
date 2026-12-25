package food.clone.food.service;

import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import food.clone.food.entity.userentity;
import food.clone.food.repository.userrepository;
import food.clone.food.request.userrequest;
import food.clone.food.request.userresponse;
import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class userserviceimp implements userservice {
    private final userrepository userrepo;
    private final PasswordEncoder passwordEncoder;
    private final authenticationfacade authenticationfacade;

    @Override
    public userresponse registeruser(userrequest request) {
        userentity newuser=convertToEntity(request);
        newuser=userrepo.save(newuser);
        return convetToResponse(newuser);

    }

    @Override
    public String findById() {
        String loggedemail=authenticationfacade.getAuthencation().getName();
        userentity user=userrepo.findByEmail(loggedemail).orElseThrow(()-> new UsernameNotFoundException("user not found"));
        return user.getId();
    }

    private userentity convertToEntity(userrequest request) {
        return userentity.builder()
                .email(request.getEmail())
                .name(request.getName())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();
    }
    private  userresponse convetToResponse(userentity registereduser){
        return userresponse.builder()
            .id(registereduser.getId())
            .email(registereduser.getEmail())
            .name(registereduser.getName())
            .build();
    }
}
