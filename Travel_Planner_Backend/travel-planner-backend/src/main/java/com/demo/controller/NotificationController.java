package com.demo.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.dto.NotificationPreferencesDTO;
import com.demo.model.Notification;
import com.demo.model.User;
import com.demo.security.JwtTokenUtil;
import com.demo.service.CustomUserDetailsService;
import com.demo.service.NotificationService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")

public class NotificationController {

    private final NotificationService notificationService;
    private final JwtTokenUtil jwtTokenUtil;
    private final CustomUserDetailsService userDetailsService;

    // Get all notifications for current user
    @GetMapping
    public ResponseEntity<List<Notification>> getNotifications(@RequestHeader("Authorization") String token) {
        String username = jwtTokenUtil.extractUsername(token.substring(7));
        User user = userDetailsService.getUserByUsername(username);
        List<Notification> notifications = notificationService.getUserNotifications(user);
        return ResponseEntity.ok(notifications);
    }

    // Mark a notification as read
    @PutMapping("/{id}/read")
    public ResponseEntity<Void> markAsRead(@PathVariable Long id) {
        notificationService.markAsRead(id);
        return ResponseEntity.noContent().build();
    }
    @PutMapping("/preferences")
    public ResponseEntity<String> updatePreferences(@RequestBody NotificationPreferencesDTO dto,
                                                    @RequestHeader("Authorization") String token) {
        String username = jwtTokenUtil.extractUsername(token.substring(7));
        User user = userDetailsService.getUserByUsername(username);
        user.setFlightUpdates(dto.isFlightUpdates());
        user.setWeatherAlerts(dto.isWeatherAlerts());
        user.setGroupActivity(dto.isGroupActivity());
        userDetailsService.updateUser(user); // ➡️ See note below
        return ResponseEntity.ok("Preferences updated");
    }

    @GetMapping("/preferences")
    public ResponseEntity<NotificationPreferencesDTO> getPreferences(@RequestHeader("Authorization") String token) {
        String username = jwtTokenUtil.extractUsername(token.substring(7));
        User user = userDetailsService.getUserByUsername(username);

        NotificationPreferencesDTO dto = new NotificationPreferencesDTO();
        dto.setFlightUpdates(user.isFlightUpdates());
        dto.setWeatherAlerts(user.isWeatherAlerts());
        dto.setGroupActivity(user.isGroupActivity());

        return ResponseEntity.ok(dto);
    }
}
