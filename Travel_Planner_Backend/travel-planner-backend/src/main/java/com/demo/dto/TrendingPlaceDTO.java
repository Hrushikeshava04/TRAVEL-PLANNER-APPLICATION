package com.demo.dto;

public class TrendingPlaceDTO {
    private String name;
    private String address;
    private String imageUrl;
    private String fsqId; // 👈 Add this

    public TrendingPlaceDTO() {}

    public TrendingPlaceDTO(String name, String address, String imageUrl, String fsqId) {
        this.name = name;
        this.address = address;
        this.imageUrl = imageUrl;
        this.fsqId = fsqId; // 👈 Add this
    }

    // Getters and Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getFsqId() { return fsqId; }
    public void setFsqId(String fsqId) { this.fsqId = fsqId; }
}
