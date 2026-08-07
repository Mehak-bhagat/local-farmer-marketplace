package com.mehak.local_farmer_marketplace.service;

import com.mehak.local_farmer_marketplace.dto.FarmerDashboardDTO;
import com.mehak.local_farmer_marketplace.entity.Farmer;
import com.mehak.local_farmer_marketplace.entity.OrderItem;
import com.mehak.local_farmer_marketplace.entity.Product;
import com.mehak.local_farmer_marketplace.exception.ResourceNotFoundException;
import com.mehak.local_farmer_marketplace.repository.FarmerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class FarmerService {

    @Autowired
    private FarmerRepository farmerRepository;

    // Save Farmer
    public Farmer saveFarmer(Farmer farmer) {
        return farmerRepository.save(farmer);
    }

    // Get All Farmers
    public Page<Farmer> getAllFarmers(int page, int size, String sortBy) {

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by(sortBy).ascending()
        );

        return farmerRepository.findAll(pageable);
    }

    // Get Farmer By ID
    public Farmer getFarmerById(Long id) {

        return farmerRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Farmer not found with id " + id));
    }

    // Update Farmer
    public Farmer updateFarmer(Long id, Farmer farmer) {

        Farmer existingFarmer = farmerRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Farmer not found with id " + id));

        existingFarmer.setName(farmer.getName());
        existingFarmer.setEmail(farmer.getEmail());
        existingFarmer.setPassword(farmer.getPassword());
        existingFarmer.setPhone(farmer.getPhone());
        existingFarmer.setCity(farmer.getCity());
        existingFarmer.setLatitude(farmer.getLatitude());
        existingFarmer.setLongitude(farmer.getLongitude());

        return farmerRepository.save(existingFarmer);
    }

    // Delete Farmer
    public void deleteFarmer(Long id) {

        Farmer farmer = farmerRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Farmer not found with id " + id));

        farmerRepository.delete(farmer);
    }

    // Farmer Dashboard
    public FarmerDashboardDTO getDashboard(Long farmerId) {

        Farmer farmer = farmerRepository.findById(farmerId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Farmer not found with id " + farmerId));

        int totalProducts = farmer.getProducts().size();

        int totalOrders = 0;
        double totalRevenue = 0;

        for (Product product : farmer.getProducts()) {

            totalOrders += product.getOrderItems().size();

            for (OrderItem orderItem : product.getOrderItems()) {

                if (orderItem.getOrder() != null) {
                    totalRevenue += orderItem.getOrder().getTotalAmount();
                }
            }
        }

        FarmerDashboardDTO dashboard = new FarmerDashboardDTO();

        dashboard.setFarmerId(farmer.getId());
        dashboard.setFarmerName(farmer.getName());
        dashboard.setTotalProducts(totalProducts);
        dashboard.setTotalOrders(totalOrders);
        dashboard.setTotalRevenue(totalRevenue);

        return dashboard;
    }
}