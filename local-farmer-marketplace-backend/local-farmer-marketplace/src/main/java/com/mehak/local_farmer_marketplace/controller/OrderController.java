package com.mehak.local_farmer_marketplace.controller;


import com.mehak.local_farmer_marketplace.entity.Order;
import com.mehak.local_farmer_marketplace.service.OrderService;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.util.List;



@RestController
@RequestMapping("/orders")
public class OrderController {



    @Autowired
    private OrderService orderService;





    // Create Order
    @PostMapping
    public ResponseEntity<Order> createOrder(
            @RequestBody Order order) {


        return new ResponseEntity<>(
                orderService.saveOrder(order),
                HttpStatus.CREATED
        );

    }







    // Get All Orders
    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {


        return ResponseEntity.ok(
                orderService.getAllOrders()
        );

    }







    // Get Order By ID
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(
            @PathVariable Long id) {


        return ResponseEntity.ok(
                orderService.getOrderById(id)
        );

    }







    // Update Order
    @PutMapping("/{id}")
    public ResponseEntity<Order> updateOrder(
            @PathVariable Long id,
            @RequestBody Order order) {


        return ResponseEntity.ok(
                orderService.updateOrder(id, order)
        );

    }







    // Delete Order
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteOrder(
            @PathVariable Long id) {


        orderService.deleteOrder(id);


        return ResponseEntity.ok(
                "Order deleted successfully"
        );

    }







    // Checkout Cart
    @PostMapping("/checkout/{customerId}")
    public ResponseEntity<Order> checkout(
            @PathVariable Long customerId) {


        return ResponseEntity.ok(
                orderService.checkout(customerId)
        );

    }







    // Update Order Status
    @PutMapping("/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(
            @PathVariable Long id,
            @RequestParam String status) {


        return ResponseEntity.ok(
                orderService.updateOrderStatus(
                        id,
                        status
                )
        );

    }


}