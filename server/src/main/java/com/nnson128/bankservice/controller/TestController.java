package com.nnson128.bankservice.controller;

import com.nnson128.bankservice.entity.User;
import com.nnson128.bankservice.entity.enum_.Role;
import com.nnson128.bankservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/test")
@RequiredArgsConstructor
public class TestController {
    
    private final UserRepository userRepository;
    
    @GetMapping("/hello")
    public String hello() {
        return "Hello from VBank API!";
    }
    
    @PostMapping("/create-admin")
    public String createAdmin() {
        try {
            // Check if admin exists
            if (userRepository.findByUsername("admin").isPresent()) {
                return "Admin user already exists";
            }
            
            // Create admin user
            BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setEmail("admin@vbank.com");
            admin.setRole(Role.ADMIN);
            admin.setDisabled(false);
            
            userRepository.save(admin);
            return "Admin user created successfully!";
        } catch (Exception e) {
            return "Error creating admin user: " + e.getMessage();
        }
    }
}