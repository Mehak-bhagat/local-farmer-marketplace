package com.mehak.local_farmer_marketplace.controller;

import com.mehak.local_farmer_marketplace.entity.Payment;
import com.mehak.local_farmer_marketplace.service.PaymentService;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/payments")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;


    // Create Payment
    @PostMapping
    public ResponseEntity<Payment> createPayment(
            @Valid @RequestBody Payment payment) {

        return new ResponseEntity<>(
                paymentService.savePayment(payment),
                HttpStatus.CREATED
        );
    }


    // Get All Payments
    @GetMapping
    public ResponseEntity<List<Payment>> getAllPayments() {

        return ResponseEntity.ok(
                paymentService.getAllPayments()
        );
    }


    // Get Payment By ID
    @GetMapping("/{id}")
    public ResponseEntity<Payment> getPaymentById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                paymentService.getPaymentById(id)
        );
    }


    // Update Payment
    @PutMapping("/{id}")
    public ResponseEntity<Payment> updatePayment(
            @PathVariable Long id,
            @Valid @RequestBody Payment payment) {

        return ResponseEntity.ok(
                paymentService.updatePayment(id, payment)
        );
    }


    // Delete Payment
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deletePayment(
            @PathVariable Long id) {

        paymentService.deletePayment(id);

        return ResponseEntity.ok("Payment deleted successfully.");
    }


    // Pagination
    @GetMapping("/pagination")
    public ResponseEntity<Page<Payment>> getPaymentsWithPagination(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        return ResponseEntity.ok(
                paymentService.getPaymentsWithPagination(page, size)
        );
    }


    // Sorting
    @GetMapping("/sorting/{field}")
    public ResponseEntity<List<Payment>> getPaymentsWithSorting(
            @PathVariable String field) {

        return ResponseEntity.ok(
                paymentService.getPaymentsWithSorting(field)
        );
    }


    // Pagination + Sorting
    @GetMapping("/pagination-sorting")
    public ResponseEntity<Page<Payment>> getPaymentsWithPaginationAndSorting(
            @RequestParam int page,
            @RequestParam int size,
            @RequestParam String field,
            @RequestParam(defaultValue = "asc") String direction) {

        return ResponseEntity.ok(
                paymentService.getPaymentsWithPaginationAndSorting(
                        page,
                        size,
                        field,
                        direction
                )
        );
    }


    // Get Payment By Order
    @GetMapping("/order/{orderId}")
    public ResponseEntity<Payment> getPaymentByOrder(
            @PathVariable Long orderId) {

        return ResponseEntity.ok(
                paymentService.getPaymentByOrder(orderId)
        );
    }


    // Get Payments By Status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Payment>> getPaymentsByStatus(
            @PathVariable String status) {

        return ResponseEntity.ok(
                paymentService.getPaymentsByStatus(status)
        );
    }


    // Get Payments By Method
    @GetMapping("/method/{method}")
    public ResponseEntity<List<Payment>> getPaymentsByMethod(
            @PathVariable String method) {

        return ResponseEntity.ok(
                paymentService.getPaymentsByMethod(method)
        );
    }

}