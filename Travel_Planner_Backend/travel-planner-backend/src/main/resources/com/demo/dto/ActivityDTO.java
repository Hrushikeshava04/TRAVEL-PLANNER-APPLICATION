package com.demo.dto;

import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class ActivityDTO {
    private Long id;
    private Long tripId;
    private String title;
    private String description;
    private String location;
    private LocalDate date;
    private LocalTime time;
}
