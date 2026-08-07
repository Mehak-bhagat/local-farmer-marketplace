package com.mehak.local_farmer_marketplace.dto;

import java.time.LocalDate;

public class OrderDTO {

    private Long id;
    private LocalDate orderDate;
    private Integer quantity;
    private Double totalAmount;
    private String status;

    public OrderDTO() {
    }

    public OrderDTO(Long id, LocalDate orderDate, Integer quantity,
                    Double totalAmount, String status) {
        this.id = id;
        this.orderDate = orderDate;
        this.quantity = quantity;
        this.totalAmount = totalAmount;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getOrderDate() {
        return orderDate;
    }

    public void setOrderDate(LocalDate orderDate) {
        this.orderDate = orderDate;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}