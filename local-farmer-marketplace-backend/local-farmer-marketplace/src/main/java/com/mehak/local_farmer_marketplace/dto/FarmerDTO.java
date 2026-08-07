package com.mehak.local_farmer_marketplace.dto;
public class FarmerDTO {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private String village;
    private String city;
    private String state;

    public FarmerDTO() {
    }

    public FarmerDTO(Long id, String name, String email, String phone,
                     String village, String city, String state) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.village = village;
        this.city = city;
        this.state = state;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getVillage() {
        return village;
    }

    public void setVillage(String village) {
        this.village = village;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }
}