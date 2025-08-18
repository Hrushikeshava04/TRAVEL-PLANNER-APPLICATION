package com.demo.controller;



import java.security.Principal;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.dto.AuthRequest;
import com.demo.dto.AuthResponse;
import com.demo.dto.RegisterRequest;
import com.demo.model.User;
import com.demo.repository.UserRepository;
import com.demo.security.JwtTokenUtil;
@CrossOrigin(origins = "http://localhost:3000")
	@RestController
	@RequestMapping("/api/auth")
	public class AuthController {

	    @Autowired private AuthenticationManager authManager;
	    @Autowired private UserRepository userRepository;
	    @Autowired private JwtTokenUtil jwtUtil;
	    @Autowired private PasswordEncoder passwordEncoder;

	    @PostMapping("/register")
	    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
	        // Check if username already exists
	        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
	            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("message", "Username already exists"));
	        }

	        // Check if email already exists
	        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
	            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("message", "Email already exists"));
	        }

	        // Create and save new user
	        User user = new User();
	        user.setUsername(request.getUsername());
	        user.setEmail(request.getEmail());
	        user.setPassword(passwordEncoder.encode(request.getPassword()));
	        userRepository.save(user);

	        // Generate JWT after registration
	        String token = jwtUtil.generateToken(user);

	        // Return token and user info
	        return ResponseEntity.ok(
	            Map.of(
	                "token", token,
	                "user", Map.of(
	                    "username", user.getUsername(),
	                    "email", user.getEmail()
	                )
	            )
	        );
	    }




	    @PostMapping("/login")
	    public AuthResponse login(@RequestBody AuthRequest request) {

	        // Find user by username or email
	        Optional<User> userOpt = userRepository.findByUsername(request.getIdentifier());
	        if (userOpt.isEmpty()) {
	            userOpt = userRepository.findByEmail(request.getIdentifier());
	        }

	        if (userOpt.isEmpty()) {
	            throw new RuntimeException("Invalid username/email or password");
	        }

	        User user = userOpt.get();

	        // Spring Security authentication works with username
	        authManager.authenticate(
	            new UsernamePasswordAuthenticationToken(user.getUsername(), request.getPassword())
	        );

	        // Generate token based on authenticated user
	        String token = jwtUtil.generateToken(user);

	        return new AuthResponse(token, user.getUsername(), user.getEmail());
	    }

	    
	 // Authenticated user update
	    @PutMapping("/me")
	    public ResponseEntity<?> updateProfile(@RequestBody Map<String, String> updates, Principal principal) {
	        Optional<User> optionalUser = userRepository.findByUsername(principal.getName());
	        if (optionalUser.isEmpty()) {
	            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
	        }
	        User user = optionalUser.get();
	        updates.forEach((key, value) -> {
	            switch (key) {
	                case "username": user.setUsername(value); break;
	                case "email": user.setEmail(value); break;
	            }
	        });
	        userRepository.save(user);
	        return ResponseEntity.ok("Profile updated");
	    }
	    
}


