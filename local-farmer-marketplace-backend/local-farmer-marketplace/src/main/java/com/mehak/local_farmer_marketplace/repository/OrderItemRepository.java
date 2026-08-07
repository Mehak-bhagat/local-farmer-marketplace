package com.mehak.local_farmer_marketplace.repository;


import com.mehak.local_farmer_marketplace.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;


public interface OrderItemRepository
        extends JpaRepository<OrderItem, Long> {

}