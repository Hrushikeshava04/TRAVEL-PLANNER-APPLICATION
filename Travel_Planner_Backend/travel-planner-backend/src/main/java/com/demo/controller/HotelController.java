package com.demo.controller;

import com.demo.dto.HotelDTO;
import com.demo.service.HotelService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/hotels")
public class HotelController {

    private final HotelService hotelService;

    public HotelController(HotelService hotelService) {
        this.hotelService = hotelService;
    }

    @GetMapping("/search")
    public ResponseEntity<List<HotelDTO>> searchHotels(@RequestParam String cityCode) {
        List<HotelDTO> hotels = hotelService.searchHotelsByCity(cityCode);
        return ResponseEntity.ok(hotels);
    }
}
