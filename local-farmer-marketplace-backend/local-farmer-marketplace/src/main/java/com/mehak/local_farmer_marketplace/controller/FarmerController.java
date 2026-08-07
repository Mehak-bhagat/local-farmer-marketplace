package com.mehak.local_farmer_marketplace.controller;

import com.mehak.local_farmer_marketplace.dto.FarmerDashboardDTO;
import com.mehak.local_farmer_marketplace.entity.Farmer;
import com.mehak.local_farmer_marketplace.service.FarmerService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/farmers")
public class FarmerController {

    @Autowired
    private FarmerService farmerService;

    // Add Farmer
    @PostMapping
    public ResponseEntity<Farmer> saveFarmer(@Valid @RequestBody Farmer farmer) {

        Farmer savedFarmer = farmerService.saveFarmer(farmer);

        return new ResponseEntity<>(savedFarmer, HttpStatus.CREATED);
    }

    // Get All Farmers with Pagination & Sorting
    @GetMapping
    public ResponseEntity<Page<Farmer>> getAllFarmers(

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "5") int size,

            @RequestParam(defaultValue = "id") String sortBy) {

        return ResponseEntity.ok(
                farmerService.getAllFarmers(page, size, sortBy));
    }

    // Get Farmer By ID
    @GetMapping("/{id}")
    public ResponseEntity<Farmer> getFarmerById(@PathVariable Long id) {

        return ResponseEntity.ok(
                farmerService.getFarmerById(id));
    }

    // Update Farmer
    @PutMapping("/{id}")
    public ResponseEntity<Farmer> updateFarmer(

            @PathVariable Long id,

            @Valid @RequestBody Farmer farmer) {

        return ResponseEntity.ok(
                farmerService.updateFarmer(id, farmer));
    }

    // Delete Farmer
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteFarmer(@PathVariable Long id) {

        farmerService.deleteFarmer(id);

        return ResponseEntity.ok("Farmer deleted successfully.");
    }

    // Farmer Dashboard
    @GetMapping("/dashboard/{id}")
    public ResponseEntity<FarmerDashboardDTO> getDashboard(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                farmerService.getDashboard(id));
    }
}