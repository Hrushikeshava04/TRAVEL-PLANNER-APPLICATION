package com.demo.service;

import java.util.ArrayList;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.demo.model.User;
import com.demo.repository.UserRepository;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;
   

    @Override
    public UserDetails loadUserByUsername(String input) throws UsernameNotFoundException {
        Optional<User> userOptional;

        // Try finding by email
        if (input.contains("@")) {
            userOptional = userRepository.findByEmail(input);
        } else {
            userOptional = userRepository.findByUsername(input);
        }

        User user = userOptional.orElseThrow(() ->
                new UsernameNotFoundException("User not found with username or email: " + input));

        return new org.springframework.security.core.userdetails.User(
        		 user.getUsername(),  // ⚠️ Use email or username based on what your token uses
                user.getPassword(),
                new ArrayList<>()
        );
    }
    public User getUserByUsername(String input) {
        if (input.contains("@")) {
            return userRepository.findByEmail(input)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + input));
        } else {
            return userRepository.findByUsername(input)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with username: " + input));
        }
    }

    public void updateUser(User user) {
        userRepository.save(user);
    }

}
