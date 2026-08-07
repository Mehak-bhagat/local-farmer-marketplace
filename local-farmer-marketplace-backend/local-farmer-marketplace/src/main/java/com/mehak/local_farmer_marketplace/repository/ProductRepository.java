package com.mehak.local_farmer_marketplace.repository;

import com.mehak.local_farmer_marketplace.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByFarmerId(Long farmerId);

    List<Product> findByCategoryIgnoreCase(String category);

    List<Product> findByPriceBetween(double minPrice, double maxPrice);

    Page<Product> findAll(Pageable pageable);

    @Query("""
            SELECT p FROM Product p
            WHERE
            LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%'))
            OR LOWER(p.category) LIKE LOWER(CONCAT('%', :keyword, '%'))
            OR LOWER(p.farmer.name) LIKE LOWER(CONCAT('%', :keyword, '%'))
            OR LOWER(p.farmer.city) LIKE LOWER(CONCAT('%', :keyword, '%'))
            """)
    List<Product> searchProducts(String keyword);

}