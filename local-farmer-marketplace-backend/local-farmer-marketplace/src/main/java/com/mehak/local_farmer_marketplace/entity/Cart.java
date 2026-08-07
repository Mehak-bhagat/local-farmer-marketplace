package com.mehak.local_farmer_marketplace.entity;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    // One customer has one cart
    @OneToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;


    // One cart has many cart items
    @OneToMany(
            mappedBy = "cart",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<CartItem> items = new ArrayList<>();



    public Cart() {
    }


    public Long getId() {
        return id;
    }


    public void setId(Long id) {
        this.id = id;
    }


    public Customer getCustomer() {
        return customer;
    }


    public void setCustomer(Customer customer) {
        this.customer = customer;
    }


    public List<CartItem> getItems() {
        return items;
    }


    public void setItems(List<CartItem> items) {
        this.items = items;
    }
}