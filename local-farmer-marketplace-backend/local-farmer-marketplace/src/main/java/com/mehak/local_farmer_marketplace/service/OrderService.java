package com.mehak.local_farmer_marketplace.service;


import com.mehak.local_farmer_marketplace.entity.Order;

import java.util.List;


public interface OrderService {


    // Create Order
    Order saveOrder(Order order);



    // Get All Orders
    List<Order> getAllOrders();



    // Get Order By ID
    Order getOrderById(Long id);



    // Update Order
    Order updateOrder(Long id, Order order);



    // Delete Order
    void deleteOrder(Long id);



    // Checkout Cart
    Order checkout(Long customerId);



    // Update Order Status
    Order updateOrderStatus(Long id, String status);

}