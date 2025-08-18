package com.demo.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.dto.BookingResponse;
import com.demo.dto.FlightBookingRequest;
import com.demo.dto.FlightBookingResponse;
import com.demo.dto.HotelBookingRequest;
import com.demo.dto.HotelBookingResponse;
import com.demo.model.Booking;
import com.demo.service.BookingService;


@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:3000")

public class BookingController {

    @Autowired
    private BookingService bookingService;

    // Real-time Flight Booking
    @PostMapping("/flight")
    public ResponseEntity<Booking> bookFlight(
        @RequestBody FlightBookingRequest flightRequest,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        Booking booking = bookingService.createFlightBooking(
            flightRequest.getAirline(),
            flightRequest.getOrigin(),
            flightRequest.getDestination(),
            flightRequest.getDepartureDate(),
            flightRequest.getDepartureTime(),
            flightRequest.getArrivalTime(),
            userDetails.getUsername() // email/username
        );
        return ResponseEntity.ok(booking);
    }


    @PostMapping("/hotel")
    public ResponseEntity<HotelBookingResponse> bookHotel(
        @RequestBody HotelBookingRequest request,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        Booking booking = bookingService.createHotelBooking(
            request.getHotelName(),
            request.getCity(),
            request.getCheckInDate(),
            request.getCheckOutDate(),
            request.getGuests(),
            userDetails.getUsername() // email
        );
        return ResponseEntity.ok(new HotelBookingResponse(booking));
    }

    @GetMapping("/my")
    public List<?> getMyBookings(Authentication authentication) {
        String usernameOrEmail = authentication.getName();
        return bookingService.getBookingsByUsernameOrEmail(usernameOrEmail)
                             .stream()
                             .map(booking -> {
                                 if ("hotel".equals(booking.getType())) {
                                     return new HotelBookingResponse(booking);
                                 } else {
                                     return new FlightBookingResponse(booking);
                                 }
                             })
                             .collect(Collectors.toList());
    }


    
 // Get booking by ID
    @GetMapping("/{bookingId}")
    public ResponseEntity<BookingResponse> getBooking(@PathVariable Long bookingId) {
        Booking booking = bookingService.getBookingById(bookingId);
        return ResponseEntity.ok(new BookingResponse(booking));
    }

 // Optional: Get all bookings (useful for real-time users)
    @GetMapping
    public ResponseEntity<List<Booking>> getAllBookings() {
        List<Booking> bookings = bookingService.getAllBookings();
        return ResponseEntity.ok(bookings);
    }
 // Cancel a booking by ID
    @DeleteMapping("/{bookingId}")
    public ResponseEntity<Void> cancelBooking(@PathVariable Long bookingId) {
        bookingService.deleteBookingById(bookingId);
        return ResponseEntity.noContent().build(); // 204 No Content
    }

 



}
