package com.angularquest.backend.service;

import com.angularquest.backend.model.dto.AuthResponse;
import com.angularquest.backend.model.dto.LoginRequest;
import com.angularquest.backend.model.dto.RegisterRequest;
import com.angularquest.backend.model.entity.User;
import com.angularquest.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtService jwtService;
    
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username is already taken");
        }
        
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email is already in use");
        }
        
        User user = new User(
            request.getUsername(),
            request.getEmail(),
            passwordEncoder.encode(request.getPassword())
        );
        
        user = userRepository.save(user);
        
        String token = jwtService.generateToken(user.getUsername());
        
        return new AuthResponse(token, user.getUsername(), user.getEmail(), user.getId());
    }
    
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByUsernameOrEmail(
            request.getUsernameOrEmail(), 
            request.getUsernameOrEmail()
        ).orElseThrow(() -> new RuntimeException("Invalid username/email or password"));
        
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid username/email or password");
        }
        
        String token = jwtService.generateToken(user.getUsername());
        
        return new AuthResponse(token, user.getUsername(), user.getEmail(), user.getId());
    }
}
