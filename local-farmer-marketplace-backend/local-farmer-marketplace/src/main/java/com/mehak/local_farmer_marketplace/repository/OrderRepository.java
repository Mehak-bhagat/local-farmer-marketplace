package com.mehak.local_farmer_marketplace.repository;

import com.mehak.local_farmer_marketplace.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    // Get all orders of a customer
    List<Order> findByCustomerId(Long customerId);
}