package com.nnson128.bankservice.configuration;


import com.nnson128.bankservice.entity.User;
import com.nnson128.bankservice.entity.enum_.Role;
import com.nnson128.bankservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@Slf4j
@RequiredArgsConstructor
public class AppConfig {

    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;

    @Bean
    ApplicationRunner applicationRunner(){
        return args -> {
            if(userRepository.findByUsername("admin").isEmpty()){
                Role adminRole = Role.ADMIN;
                User users = User.builder()
                        .username("admin")
                        .password(passwordEncoder.encode("admin"))
                        .firstName("admin")
                        .role(adminRole)
                        .build();
                userRepository.save(users);
                log.info("ADMIN saved successfully");
            }
        };
    }
}
