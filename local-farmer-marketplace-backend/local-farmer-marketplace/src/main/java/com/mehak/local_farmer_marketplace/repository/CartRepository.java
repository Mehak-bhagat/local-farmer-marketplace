package com.mehak.local_farmer_marketplace.repository;

import com.mehak.local_farmer_marketplace.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Long> {

    Optional<Cart> findByCustomerId(Long customerId);

}