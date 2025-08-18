package com.demo.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.demo.model.Booking;
import com.demo.model.User;
import com.demo.repository.BookingRepository;
import com.demo.repository.UserRepository;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepository userRepository;

    // ✅ Flight Booking with user association
    public Booking createFlightBooking(String airline, String origin, String destination,
                                       String departureDate, String departureTime, String arrivalTime,
                                       String usernameOrEmail) {

        String details = String.format(
                "{\"airline\":\"%s\",\"origin\":\"%s\",\"destination\":\"%s\",\"departureDate\":\"%s\",\"departureTime\":\"%s\",\"arrivalTime\":\"%s\"}",
                airline, origin, destination, departureDate, departureTime, arrivalTime
        );

        User user = userRepository.findByUsername(usernameOrEmail)
                .orElseThrow(() -> new RuntimeException("User not found with username: " + usernameOrEmail));

        Booking booking = new Booking();
        booking.setType("flight");
        booking.setDetails(details);
        booking.setBookingDate(LocalDateTime.now());
        booking.setUser(user); // ✅ Associate user

        return bookingRepository.save(booking);
    }

    // ✅ Hotel Booking with user association
    public Booking createHotelBooking(String hotelName, String city, String checkInDate,
                                      String checkOutDate, int guests, String usernameOrEmail) {

        String details = String.format(
                "{\"hotelName\":\"%s\",\"city\":\"%s\",\"checkInDate\":\"%s\",\"checkOutDate\":\"%s\",\"guests\":%d}",
                hotelName, city, checkInDate, checkOutDate, guests
        );

        User user = userRepository.findByUsername(usernameOrEmail)
                .orElseThrow(() -> new RuntimeException("User not found with username: " + usernameOrEmail));

        Booking booking = new Booking();
        booking.setType("hotel");
        booking.setDetails(details);
        booking.setBookingDate(LocalDateTime.now());
        booking.setUser(user); // ✅ Associate user

        return bookingRepository.save(booking);
    }

    public Booking getBookingById(Long bookingId) {
        return bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // ✅ Only return bookings for logged-in user
    public List<Booking> getBookingsByUsernameOrEmail(String usernameOrEmail) {
        User user = userRepository.findByUsername(usernameOrEmail)
                .or(() -> userRepository.findByEmail(usernameOrEmail))
                .orElseThrow(() -> new RuntimeException("User not found: " + usernameOrEmail));

        return bookingRepository.findByUserEmail(user.getEmail()); // or use findByUser(User user)
    }


    public void deleteBookingById(Long bookingId) {
        if (!bookingRepository.existsById(bookingId)) {
            throw new RuntimeException("Booking not found with ID: " + bookingId);
        }
        bookingRepository.deleteById(bookingId);
    }
}
