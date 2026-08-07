package com.mehak.local_farmer_marketplace.service;


import com.mehak.local_farmer_marketplace.entity.Order;
import com.mehak.local_farmer_marketplace.entity.Payment;
import com.mehak.local_farmer_marketplace.repository.OrderRepository;
import com.mehak.local_farmer_marketplace.repository.PaymentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class PaymentService {


    @Autowired
    private PaymentRepository paymentRepository;


    @Autowired
    private OrderRepository orderRepository;



    // Save Payment
    public Payment savePayment(Payment payment) {


        // Payment Simulation
        payment.setPaymentStatus("SUCCESS");


        Order order = payment.getOrder();


        if(order != null) {

            order.setOrderStatus("CONFIRMED");

            orderRepository.save(order);
        }


        return paymentRepository.save(payment);

    }





    // Get All Payments
    public List<Payment> getAllPayments() {

        return paymentRepository.findAll();

    }





    // Get Payment By ID
    public Payment getPaymentById(Long id) {


        return paymentRepository.findById(id)
                .orElseThrow(
                        () -> new RuntimeException(
                                "Payment not found with id : " + id
                        )
                );

    }





    // Update Payment
    public Payment updatePayment(Long id, Payment payment) {


        Payment existingPayment = getPaymentById(id);


        existingPayment.setAmount(payment.getAmount());

        existingPayment.setPaymentMethod(
                payment.getPaymentMethod()
        );

        existingPayment.setPaymentStatus(
                payment.getPaymentStatus()
        );


        existingPayment.setOrder(
                payment.getOrder()
        );


        return paymentRepository.save(existingPayment);

    }





    // Delete Payment
    public void deletePayment(Long id) {


        Payment payment = getPaymentById(id);


        paymentRepository.delete(payment);

    }





    // Pagination
    public Page<Payment> getPaymentsWithPagination(
            int page,
            int size) {


        Pageable pageable =
                PageRequest.of(page, size);


        return paymentRepository.findAll(pageable);

    }





    // Sorting
    public List<Payment> getPaymentsWithSorting(
            String field) {


        return paymentRepository.findAll(
                Sort.by(
                        Sort.Direction.ASC,
                        field
                )
        );

    }





    // Pagination + Sorting
    public Page<Payment> getPaymentsWithPaginationAndSorting(
            int page,
            int size,
            String field,
            String direction) {


        Sort sort;


        if(direction.equalsIgnoreCase("desc")) {


            sort = Sort.by(
                    Sort.Direction.DESC,
                    field
            );


        } else {


            sort = Sort.by(
                    Sort.Direction.ASC,
                    field
            );

        }



        Pageable pageable =
                PageRequest.of(
                        page,
                        size,
                        sort
                );


        return paymentRepository.findAll(pageable);

    }





    // Find Payment By Order
    public Payment getPaymentByOrder(Long orderId) {


        return paymentRepository.findByOrderId(orderId)
                .orElseThrow(
                        () -> new RuntimeException(
                                "Payment not found for Order ID : "
                                        + orderId
                        )
                );

    }





    // Find Payment By Status
    public List<Payment> getPaymentsByStatus(
            String status) {


        return paymentRepository.findByPaymentStatus(status);

    }





    // Find Payment By Method
    public List<Payment> getPaymentsByMethod(
            String method) {


        return paymentRepository.findByPaymentMethod(method);

    }


}