package com.mehak.local_farmer_marketplace.controller;

import com.mehak.local_farmer_marketplace.entity.Cart;
import com.mehak.local_farmer_marketplace.service.CartService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/cart")
public class CartController {


    @Autowired
    private CartService cartService;



    // Add product to cart
    @PostMapping("/add")
    public ResponseEntity<Cart> addProductToCart(
            @RequestParam Long customerId,
            @RequestParam Long productId,
            @RequestParam int quantity) {


        Cart cart = cartService.addProductToCart(
                customerId,
                productId,
                quantity
        );

        return new ResponseEntity<>(cart, HttpStatus.CREATED);
    }



    // Get customer cart
    @GetMapping("/{customerId}")
    public ResponseEntity<Cart> getCart(
            @PathVariable Long customerId) {


        Cart cart = cartService.getCartByCustomerId(customerId);

        return ResponseEntity.ok(cart);
    }



    // Remove product from cart
    @DeleteMapping("/remove/{cartItemId}")
    public ResponseEntity<String> removeItem(
            @PathVariable Long cartItemId) {


        cartService.removeProductFromCart(cartItemId);

        return ResponseEntity.ok("Product removed from cart");
    }



    // Clear cart
    @DeleteMapping("/clear/{customerId}")
    public ResponseEntity<String> clearCart(
            @PathVariable Long customerId) {


        cartService.clearCart(customerId);

        return ResponseEntity.ok("Cart cleared successfully");
    }
}
