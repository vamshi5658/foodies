package food.clone.food.service;

import org.springframework.security.core.userdetails.UserDetailsService;

import java.util.Collections;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import food.clone.food.entity.userentity;
import food.clone.food.repository.userrepository;
import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class logindetailservice implements UserDetailsService{
    private final userrepository userrepo;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        userentity user=userrepo.findByEmail(email)
            .orElseThrow(()->new UsernameNotFoundException("User not found"));
        return new User(user.getEmail(), user.getPassword(), Collections.emptyList());
    }
}
