package com.mehak.local_farmer_marketplace.service;

import com.mehak.local_farmer_marketplace.entity.Product;
import com.mehak.local_farmer_marketplace.exception.ResourceNotFoundException;
import com.mehak.local_farmer_marketplace.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    // Create Product
    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    // Get All Products
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // Get Product By ID
    public Product getProductById(Long id) {

        return productRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Product not found with id " + id));
    }

    // Update Product
    public Product updateProduct(Long id, Product product) {

        Product existingProduct = getProductById(id);

        existingProduct.setName(product.getName());
        existingProduct.setCategory(product.getCategory());
        existingProduct.setPrice(product.getPrice());
        existingProduct.setQuantity(product.getQuantity());
        existingProduct.setImageUrl(product.getImageUrl());
        existingProduct.setFarmer(product.getFarmer());

        return productRepository.save(existingProduct);
    }

    // Delete Product
    public void deleteProduct(Long id) {

        Product product = getProductById(id);
        productRepository.delete(product);
    }

    // Get Products By Farmer
    public List<Product> getProductsByFarmer(Long farmerId) {

        return productRepository.findByFarmerId(farmerId);
    }

    // Pagination + Sorting
    public Page<Product> getProductsWithPagination(
            int page,
            int size,
            String sortBy,
            String direction) {

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);

        return productRepository.findAll(pageable);
    }

    // Global Search
    public List<Product> searchProducts(String keyword) {

        return productRepository.searchProducts(keyword);
    }

    // Category Filter
    public List<Product> getProductsByCategory(String category) {

        return productRepository.findByCategoryIgnoreCase(category);
    }

    // Price Filter
    public List<Product> filterByPrice(double minPrice,
                                       double maxPrice) {

        return productRepository.findByPriceBetween(minPrice, maxPrice);
    }
}