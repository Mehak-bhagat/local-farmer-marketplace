package com.mehak.local_farmer_marketplace.service;


import com.mehak.local_farmer_marketplace.entity.Farmer;
import com.mehak.local_farmer_marketplace.repository.FarmerRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;


@Service
public class LocationService {


    private final FarmerRepository farmerRepository;


    public LocationService(FarmerRepository farmerRepository) {

        this.farmerRepository = farmerRepository;

    }



    public List<Farmer> getNearbyFarmers(
            double customerLatitude,
            double customerLongitude,
            double radiusKm) {


        List<Farmer> farmers = farmerRepository.findAll();


        return farmers.stream()
                .filter(farmer -> {


                    double distance = calculateDistance(
                            customerLatitude,
                            customerLongitude,
                            farmer.getLatitude(),
                            farmer.getLongitude()
                    );


                    return distance <= radiusKm;

                })
                .collect(Collectors.toList());

    }




    // Calculate distance between two locations

    private double calculateDistance(
            double lat1,
            double lon1,
            double lat2,
            double lon2) {


        final double EARTH_RADIUS = 6371; // KM


        double latDistance =
                Math.toRadians(lat2 - lat1);


        double lonDistance =
                Math.toRadians(lon2 - lon1);



        double a =
                Math.sin(latDistance / 2) *
                        Math.sin(latDistance / 2)
                        +
                        Math.cos(Math.toRadians(lat1))
                                *
                                Math.cos(Math.toRadians(lat2))
                                *
                                Math.sin(lonDistance / 2)
                                *
                                Math.sin(lonDistance / 2);



        double c =
                2 * Math.atan2(
                        Math.sqrt(a),
                        Math.sqrt(1 - a)
                );


        return EARTH_RADIUS * c;

    }

}
