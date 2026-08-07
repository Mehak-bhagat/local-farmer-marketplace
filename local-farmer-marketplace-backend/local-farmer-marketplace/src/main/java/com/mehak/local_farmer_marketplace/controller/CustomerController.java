package com.mehak.local_farmer_marketplace.controller;

import com.mehak.local_farmer_marketplace.entity.Customer;
import com.mehak.local_farmer_marketplace.service.CustomerService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/customers")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    // Add Customer
    @PostMapping
    public ResponseEntity<Customer> saveCustomer(@Valid @RequestBody Customer customer) {

        Customer savedCustomer = customerService.saveCustomer(customer);

        return new ResponseEntity<>(savedCustomer, HttpStatus.CREATED);
    }

    // Get All Customers
    @GetMapping
    public ResponseEntity<List<Customer>> getAllCustomers() {

        List<Customer> customers = customerService.getAllCustomers();

        return ResponseEntity.ok(customers);
    }

    // Get Customer By ID
    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomerById(@PathVariable Long id) {

        Customer customer = customerService.getCustomerById(id);

        return ResponseEntity.ok(customer);
    }

    // Update Customer
    @PutMapping("/{id}")
    public ResponseEntity<Customer> updateCustomer(@PathVariable Long id,
                                                   @Valid @RequestBody Customer customer) {

        Customer updatedCustomer = customerService.updateCustomer(id, customer);

        return ResponseEntity.ok(updatedCustomer);
    }

    // Delete Customer
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCustomer(@PathVariable Long id) {

        customerService.deleteCustomer(id);

        return ResponseEntity.ok("Customer deleted successfully.");
    }

    // Pagination
    @GetMapping("/pagination")
    public ResponseEntity<Page<Customer>> getCustomersWithPagination(
            @RequestParam int page,
            @RequestParam int size) {

        Page<Customer> customers =
                customerService.getCustomersWithPagination(page, size);

        return ResponseEntity.ok(customers);
    }

    // Sorting
    @GetMapping("/sorting/{field}")
    public ResponseEntity<List<Customer>> getCustomersWithSorting(
            @PathVariable String field) {

        List<Customer> customers =
                customerService.getCustomersWithSorting(field);

        return ResponseEntity.ok(customers);
    }

    // Pagination + Sorting
    @GetMapping("/pagination-sorting")
    public ResponseEntity<Page<Customer>> getCustomersWithPaginationAndSorting(
            @RequestParam int page,
            @RequestParam int size,
            @RequestParam String field,
            @RequestParam(defaultValue = "asc") String direction) {

        Page<Customer> customers =
                customerService.getCustomersWithPaginationAndSorting(
                        page, size, field, direction);

        return ResponseEntity.ok(customers);
    }
}