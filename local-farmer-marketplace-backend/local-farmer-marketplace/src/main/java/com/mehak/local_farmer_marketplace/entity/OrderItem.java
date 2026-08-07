package com.mehak.local_farmer_marketplace.entity;


import jakarta.persistence.*;



@Entity
@Table(name = "order_items")
public class OrderItem {



    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;




    private int quantity;




    // Many order items belong to one order

    @ManyToOne
    @JoinColumn(name = "order_id")
    private Order order;




    // Many order items belong to one product

    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;






    public OrderItem() {

    }






    public Long getId() {
        return id;
    }



    public void setId(Long id) {
        this.id = id;
    }






    public int getQuantity() {
        return quantity;
    }



    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }






    public Order getOrder() {
        return order;
    }



    public void setOrder(Order order) {
        this.order = order;
    }






    public Product getProduct() {
        return product;
    }



    public void setProduct(Product product) {
        this.product = product;
    }


}