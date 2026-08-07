package com.mehak.local_farmer_marketplace.entity;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders")
public class Order {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    private String orderStatus;


    private double totalAmount;



    @ManyToOne
    @JoinColumn(name="customer_id")
    private Customer customer;



    @OneToMany(
            mappedBy = "order",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<OrderItem> orderItems = new ArrayList<>();



    @OneToOne(mappedBy = "order", cascade = CascadeType.ALL)
    private Payment payment;



    public Order(){
    }



    public Long getId() {
        return id;
    }


    public void setId(Long id) {
        this.id=id;
    }



    public String getOrderStatus() {
        return orderStatus;
    }


    public void setOrderStatus(String orderStatus) {
        this.orderStatus=orderStatus;
    }



    public double getTotalAmount() {
        return totalAmount;
    }


    public void setTotalAmount(double totalAmount) {
        this.totalAmount=totalAmount;
    }



    public Customer getCustomer() {
        return customer;
    }


    public void setCustomer(Customer customer) {
        this.customer=customer;
    }



    public List<OrderItem> getOrderItems() {
        return orderItems;
    }


    public void setOrderItems(List<OrderItem> orderItems) {
        this.orderItems=orderItems;
    }



    public Payment getPayment() {
        return payment;
    }


    public void setPayment(Payment payment) {
        this.payment=payment;
    }

}