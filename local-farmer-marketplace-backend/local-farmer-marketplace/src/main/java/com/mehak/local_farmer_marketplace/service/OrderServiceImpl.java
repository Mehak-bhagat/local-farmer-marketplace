package com.mehak.local_farmer_marketplace.service;


import com.mehak.local_farmer_marketplace.entity.Cart;
import com.mehak.local_farmer_marketplace.entity.CartItem;
import com.mehak.local_farmer_marketplace.entity.Order;
import com.mehak.local_farmer_marketplace.entity.OrderItem;


import com.mehak.local_farmer_marketplace.repository.CartRepository;
import com.mehak.local_farmer_marketplace.repository.OrderItemRepository;
import com.mehak.local_farmer_marketplace.repository.OrderRepository;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import java.util.List;



@Service
public class OrderServiceImpl implements OrderService {



    @Autowired
    private OrderRepository orderRepository;


    @Autowired
    private CartRepository cartRepository;


    @Autowired
    private OrderItemRepository orderItemRepository;





    // Create Order
    @Override
    public Order saveOrder(Order order) {

        return orderRepository.save(order);

    }





    // Get All Orders
    @Override
    public List<Order> getAllOrders() {

        return orderRepository.findAll();

    }





    // Get Order By ID
    @Override
    public Order getOrderById(Long id) {


        return orderRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Order not found with id : " + id
                        )
                );

    }





    // Update Order
    @Override
    public Order updateOrder(Long id, Order order) {


        Order existingOrder = getOrderById(id);



        existingOrder.setOrderStatus(
                order.getOrderStatus()
        );


        existingOrder.setTotalAmount(
                order.getTotalAmount()
        );



        return orderRepository.save(existingOrder);

    }





    // Delete Order
    @Override
    public void deleteOrder(Long id) {


        Order order = getOrderById(id);


        orderRepository.delete(order);

    }








    // ===========================
    // CART CHECKOUT
    // ===========================


    @Override
    public Order checkout(Long customerId) {



        Cart cart =
                cartRepository.findByCustomerId(customerId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Cart not found"
                                )
                        );



        if(cart.getItems().isEmpty()) {


            throw new RuntimeException(
                    "Cart is empty"
            );

        }





        Order order = new Order();



        order.setCustomer(
                cart.getCustomer()
        );



        order.setOrderStatus(
                "PENDING"
        );



        Order savedOrder =
                orderRepository.save(order);





        double totalAmount = 0;





        for(CartItem cartItem : cart.getItems()) {



            OrderItem orderItem =
                    new OrderItem();



            orderItem.setOrder(
                    savedOrder
            );



            orderItem.setProduct(
                    cartItem.getProduct()
            );



            orderItem.setQuantity(
                    cartItem.getQuantity()
            );





            double price =
                    cartItem.getProduct().getPrice()
                            *
                            cartItem.getQuantity();



            totalAmount =
                    totalAmount + price;





            orderItemRepository.save(orderItem);


        }





        savedOrder.setTotalAmount(
                totalAmount
        );



        orderRepository.save(savedOrder);





        // Clear cart after checkout

        cart.getItems().clear();


        cartRepository.save(cart);





        return savedOrder;

    }








    // ===========================
    // UPDATE ORDER STATUS
    // ===========================


    @Override
    public Order updateOrderStatus(
            Long id,
            String status) {



        Order order =
                getOrderById(id);




        if(status.equalsIgnoreCase("PENDING")
                ||
                status.equalsIgnoreCase("CONFIRMED")
                ||
                status.equalsIgnoreCase("SHIPPED")
                ||
                status.equalsIgnoreCase("DELIVERED")
                ||
                status.equalsIgnoreCase("CANCELLED")) {



            order.setOrderStatus(
                    status.toUpperCase()
            );


        }
        else {


            throw new RuntimeException(
                    "Invalid Order Status"
            );

        }




        return orderRepository.save(order);

    }


}