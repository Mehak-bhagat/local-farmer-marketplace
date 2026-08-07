package com.mehak.local_farmer_marketplace.dto;

public class FarmerDashboardDTO {

    private Long farmerId;
    private String farmerName;
    private int totalProducts;
    private int totalOrders;
    private double totalRevenue;

    public FarmerDashboardDTO() {
    }

    public FarmerDashboardDTO(Long farmerId, String farmerName,
                              int totalProducts,
                              int totalOrders,
                              double totalRevenue) {
        this.farmerId = farmerId;
        this.farmerName = farmerName;
        this.totalProducts = totalProducts;
        this.totalOrders = totalOrders;
        this.totalRevenue = totalRevenue;
    }

    public Long getFarmerId() {
        return farmerId;
    }

    public void setFarmerId(Long farmerId) {
        this.farmerId = farmerId;
    }

    public String getFarmerName() {
        return farmerName;
    }

    public void setFarmerName(String farmerName) {
        this.farmerName = farmerName;
    }

    public int getTotalProducts() {
        return totalProducts;
    }

    public void setTotalProducts(int totalProducts) {
        this.totalProducts = totalProducts;
    }

    public int getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(int totalOrders) {
        this.totalOrders = totalOrders;
    }

    public double getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(double totalRevenue) {
        this.totalRevenue = totalRevenue;
    }
}