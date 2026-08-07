package com.mehak.local_farmer_marketplace.repository;


import com.mehak.local_farmer_marketplace.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;


public interface PaymentRepository
        extends JpaRepository<Payment,Long>{



    Optional<Payment> findByOrderId(Long orderId);



    List<Payment> findByPaymentStatus(String paymentStatus);



    List<Payment> findByPaymentMethod(String paymentMethod);


}