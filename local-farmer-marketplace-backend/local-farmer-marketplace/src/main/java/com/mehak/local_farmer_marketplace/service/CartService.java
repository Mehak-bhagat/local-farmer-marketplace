package com.mehak.local_farmer_marketplace.service;

import com.mehak.local_farmer_marketplace.entity.Cart;

public interface CartService {

    Cart getCartByCustomerId(Long customerId);

    Cart addProductToCart(Long customerId, Long productId, int quantity);

    void removeProductFromCart(Long cartItemId);

    void clearCart(Long customerId);
}