package com.demo.dto;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
public class Place {
    private String fsq_id;
    private String name;
    private Location location;
    private List<Category> categories;

    @JsonProperty("fsq_id")

    public String getFsq_id() {
        return fsq_id;
    }

    public void setFsq_id(String fsq_id) {
        this.fsq_id = fsq_id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Location getLocation() {
        return location;
    }

    public void setLocation(Location location) {
        this.location = location;
    }

    public List<Category> getCategories() {
        return categories;
    }

    public void setCategories(List<Category> categories) {
        this.categories = categories;
    }
}
