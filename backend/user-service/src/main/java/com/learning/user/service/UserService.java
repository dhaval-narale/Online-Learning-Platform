package com.learning.user.service;

import com.learning.user.entity.User;
import com.learning.user.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    public User registerUser(String username, String email, String password, User.Role role) {
        if (userRepository.existsByUsername(username)) {
            throw new RuntimeException("Username already exists");
        }
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email already exists");
        }
        
        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setRole(role);
        
        return userRepository.save(user);
    }
    
    public User authenticateUser(String username, String password) {
        System.out.println("Authenticating user: " + username);
        User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        System.out.println("User found, checking password...");
        System.out.println("Stored hash: " + user.getPasswordHash());
        System.out.println("Input password: " + password);
        
        if (!passwordEncoder.matches(password, user.getPasswordHash())) {
            System.out.println("Password does not match");
            throw new RuntimeException("Invalid password");
        }
        
        System.out.println("Password matches!");
        return user;
    }
    
    public User findById(Long id) {
        return userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found"));
    }
}