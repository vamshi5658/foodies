package food.clone.food.service;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

@Component
public class authenticationfacadeimp implements authenticationfacade{
	@Override
	public Authentication getAuthencation() {
		return SecurityContextHolder.getContext().getAuthentication();
	}
}
