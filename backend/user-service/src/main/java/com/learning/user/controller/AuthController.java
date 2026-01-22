package com.learning.user.controller;

import com.learning.user.dto.LoginRequest;
import com.learning.user.dto.RegisterRequest;
import com.learning.user.dto.AuthResponse;
import com.learning.user.entity.User;
import com.learning.user.service.JwtService;
import com.learning.user.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private JwtService jwtService;
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        try {
            System.out.println("Login attempt for: " + request.getUsername());
            User user = userService.authenticateUser(request.getUsername(), request.getPassword());
            String token = jwtService.generateToken(user.getUsername(), user.getRole().name());
            System.out.println("Login successful for: " + user.getUsername());
            
            return ResponseEntity.ok(new AuthResponse(token, user.getUsername(), user.getRole().name()));
        } catch (Exception e) {
            System.out.println("Login failed: " + e.getMessage());
            return ResponseEntity.status(401).build();
        }
    }
    
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        try {
            System.out.println("Registration attempt for: " + request.getUsername());
            User.Role role = User.Role.valueOf(request.getRole().toUpperCase());
            User user = userService.registerUser(
                request.getUsername(), 
                request.getEmail(), 
                request.getPassword(), 
                role
            );
            
            String token = jwtService.generateToken(user.getUsername(), user.getRole().name());
            System.out.println("Registration successful for: " + user.getUsername());
            
            return ResponseEntity.ok(new AuthResponse(token, user.getUsername(), user.getRole().name()));
        } catch (Exception e) {
            System.out.println("Registration failed: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(400).build();
        }
    }
    
    @GetMapping("/validate")
    public ResponseEntity<Boolean> validateToken(@RequestHeader("Authorization") String token) {
        try {
            String jwt = token.replace("Bearer ", "");
            return ResponseEntity.ok(jwtService.isTokenValid(jwt));
        } catch (Exception e) {
            return ResponseEntity.ok(false);
        }
    }
}