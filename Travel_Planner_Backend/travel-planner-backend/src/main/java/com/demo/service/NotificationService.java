package com.demo.service;

import java.time.LocalDateTime;

import java.util.List;

import org.springframework.stereotype.Service;

import com.demo.model.Notification;
import com.demo.model.NotificationType;
import com.demo.model.User;
import com.demo.repository.NotificationRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public void sendNotification(User user, String message, NotificationType type) {
        Notification notification = Notification.builder()
                .user(user)
                .message(message)
                .type(type)
                .createdAt(LocalDateTime.now())
                .isRead(false)
                .build();
        notificationRepository.save(notification);
    }

    public List<Notification> getUserNotifications(User user) {
        return notificationRepository.findByUserOrderByCreatedAtDesc(user);
    }

    public void markAsRead(Long notificationId) {
        notificationRepository.findById(notificationId).ifPresent(notification -> {
        	notification.setRead(true);
            notificationRepository.save(notification);
        });
    }
 // com.demo.service.NotificationService.java
    public void sendFlightNotification(User user, String message) {
        if (user.isFlightUpdates()) {
            sendNotification(user, message, NotificationType.FLIGHT_UPDATE); // Or default to something
        }
    }

    public void sendWeatherNotification(User user, String message) {
        if (user.isWeatherAlerts()) {
            sendNotification(user, message, NotificationType.WEATHER_FORECAST); // Or default to something
        }
    }

    public void sendGroupActivityNotification(User user, String message) {
        if (user.isGroupActivity()) {
            sendNotification(user, message, NotificationType.GROUP_ACTIVITY); // Or default to something
        }
    }

}
