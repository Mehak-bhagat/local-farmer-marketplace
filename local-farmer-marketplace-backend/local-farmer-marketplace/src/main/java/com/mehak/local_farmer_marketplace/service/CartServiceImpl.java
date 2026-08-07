package com.mehak.local_farmer_marketplace.service;

import com.mehak.local_farmer_marketplace.entity.Cart;
import com.mehak.local_farmer_marketplace.entity.CartItem;
import com.mehak.local_farmer_marketplace.entity.Customer;
import com.mehak.local_farmer_marketplace.entity.Product;
import com.mehak.local_farmer_marketplace.repository.CartItemRepository;
import com.mehak.local_farmer_marketplace.repository.CartRepository;
import com.mehak.local_farmer_marketplace.repository.CustomerRepository;
import com.mehak.local_farmer_marketplace.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private ProductRepository productRepository;

    @Override
    public Cart getCartByCustomerId(Long customerId) {

        return cartRepository.findByCustomerId(customerId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
    }

    @Override
    public Cart addProductToCart(Long customerId, Long productId, int quantity) {

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Cart cart = cartRepository.findByCustomerId(customerId)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setCustomer(customer);
                    return cartRepository.save(newCart);
                });

        CartItem cartItem = new CartItem();
        cartItem.setCart(cart);
        cartItem.setProduct(product);
        cartItem.setQuantity(quantity);

        cartItemRepository.save(cartItem);

        cart.getItems().add(cartItem);

        return cartRepository.save(cart);
    }

    @Override
    public void removeProductFromCart(Long cartItemId) {

        cartItemRepository.deleteById(cartItemId);
    }

    @Override
    public void clearCart(Long customerId) {

        Cart cart = cartRepository.findByCustomerId(customerId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        cart.getItems().clear();

        cartRepository.save(cart);
    }
}