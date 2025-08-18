package com.demo.dto;

import java.util.List;

import lombok.Data;

@Data
public class PlaceResponse {
    private List<Place> results;

    public List<Place> getResults() {
        return results;
    }

    public void setResults(List<Place> results) {
        this.results = results;
    }
}
