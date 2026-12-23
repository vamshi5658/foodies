package food.clone.food.controller;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import food.clone.food.request.Authencation;
import food.clone.food.request.Autheticationres;
import food.clone.food.service.logindetailservice;
import food.clone.food.util.jwttoken;
import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api")
@AllArgsConstructor
public class authenticationcontroller {
    private  final AuthenticationManager authenticationManager;
    private final logindetailservice logindetailservice;
    private final jwttoken jwttoken;
    @PostMapping("/login")
    public Autheticationres login(@RequestBody Authencation request){
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        UserDetails userDetails = logindetailservice.loadUserByUsername(request.getEmail());
        String jwt=jwttoken.generatetoken(userDetails);
        return new Autheticationres(request.getEmail(), jwt);
    }
}
