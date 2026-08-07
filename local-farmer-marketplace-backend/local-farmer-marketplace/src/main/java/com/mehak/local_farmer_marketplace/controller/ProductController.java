package com.mehak.local_farmer_marketplace.controller;

import com.mehak.local_farmer_marketplace.entity.Product;
import com.mehak.local_farmer_marketplace.service.FileUploadService;
import com.mehak.local_farmer_marketplace.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private FileUploadService fileUploadService;

    // Create Product
    @PostMapping
    public ResponseEntity<Product> createProduct(
            @RequestBody Product product) {

        return new ResponseEntity<>(
                productService.saveProduct(product),
                HttpStatus.CREATED);
    }

    // Get All Products
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {

        return ResponseEntity.ok(
                productService.getAllProducts());
    }

    // Get Product By ID
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                productService.getProductById(id));
    }

    // Update Product
    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @RequestBody Product product) {

        return ResponseEntity.ok(
                productService.updateProduct(id, product));
    }

    // Delete Product
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProduct(
            @PathVariable Long id) {

        productService.deleteProduct(id);

        return ResponseEntity.ok(
                "Product deleted successfully");
    }

    // Pagination + Sorting
    @GetMapping("/page")
    public ResponseEntity<Page<Product>> getProductsWithPagination(

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "5") int size,

            @RequestParam(defaultValue = "id") String sortBy,

            @RequestParam(defaultValue = "asc") String direction) {

        return ResponseEntity.ok(
                productService.getProductsWithPagination(
                        page,
                        size,
                        sortBy,
                        direction));
    }

    // Global Search
    @GetMapping("/search")
    public ResponseEntity<List<Product>> searchProducts(
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                productService.searchProducts(keyword));
    }

    // Products By Category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Product>> getProductsByCategory(
            @PathVariable String category) {

        return ResponseEntity.ok(
                productService.getProductsByCategory(category));
    }

    // Products By Price
    @GetMapping("/filter")
    public ResponseEntity<List<Product>> filterProducts(

            @RequestParam double minPrice,

            @RequestParam double maxPrice) {

        return ResponseEntity.ok(
                productService.filterByPrice(
                        minPrice,
                        maxPrice));
    }

    // Upload Product Image
    @PostMapping("/{id}/image")
    public ResponseEntity<String> uploadProductImage(

            @PathVariable Long id,

            @RequestParam("file") MultipartFile file)
            throws IOException {

        Product product =
                productService.getProductById(id);

        String imageUrl =
                fileUploadService.uploadImage(file);

        product.setImageUrl(imageUrl);

        productService.saveProduct(product);

        return ResponseEntity.ok(
                "Image uploaded successfully: " + imageUrl);
    }

    // Products By Farmer
    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<Product>> getProductsByFarmer(
            @PathVariable Long farmerId) {

        return ResponseEntity.ok(
                productService.getProductsByFarmer(farmerId));
    }
}