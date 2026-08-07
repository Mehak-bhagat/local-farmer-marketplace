package com.mehak.local_farmer_marketplace.repository;

import com.mehak.local_farmer_marketplace.entity.Farmer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FarmerRepository extends JpaRepository<Farmer, Long> {

}