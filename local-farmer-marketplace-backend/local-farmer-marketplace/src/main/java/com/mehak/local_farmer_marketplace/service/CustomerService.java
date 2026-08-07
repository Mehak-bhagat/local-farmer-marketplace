package com.mehak.local_farmer_marketplace.service;

import com.mehak.local_farmer_marketplace.entity.Customer;
import com.mehak.local_farmer_marketplace.exception.ResourceNotFoundException;
import com.mehak.local_farmer_marketplace.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    // Save Customer
    public Customer saveCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    // Get All Customers
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    // Get Customer By ID
    public Customer getCustomerById(Long id) {

        return customerRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Customer not found with id " + id));
    }

    // Update Customer
    public Customer updateCustomer(Long id, Customer customer) {

        Customer existingCustomer = customerRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Customer not found with id " + id));

        existingCustomer.setName(customer.getName());
        existingCustomer.setEmail(customer.getEmail());
        existingCustomer.setPhone(customer.getPhone());

        return customerRepository.save(existingCustomer);
    }

    // Delete Customer
    public void deleteCustomer(Long id) {

        Customer customer = customerRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Customer not found with id " + id));

        customerRepository.delete(customer);
    }

    // Pagination
    public Page<Customer> getCustomersWithPagination(int page, int size) {

        Pageable pageable = PageRequest.of(page, size);

        return customerRepository.findAll(pageable);
    }

    // Sorting
    public List<Customer> getCustomersWithSorting(String field) {

        return customerRepository.findAll(Sort.by(Sort.Direction.ASC, field));
    }

    // Pagination + Sorting
    public Page<Customer> getCustomersWithPaginationAndSorting(int page,
                                                               int size,
                                                               String field,
                                                               String direction) {

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(field).descending()
                : Sort.by(field).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);

        return customerRepository.findAll(pageable);
    }
}