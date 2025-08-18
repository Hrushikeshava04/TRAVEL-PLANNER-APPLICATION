// VisaRequirementResponse.java
package com.demo.dto;

import lombok.Data;

@Data
public class VisaRequirementResponse {
    private int id;
    private Country passport;
    private Country destination;
    private String dur;
    private Category category;
    private String last_updated;

    // Inner classes
    @Data
    public static class Country {
        private String name;
        private String code;
        // getters and setters
    }
  @Data
    public static class Category {
        private String name;
        private String code;
        // getters and setters
    }

    // getters and setters
}
