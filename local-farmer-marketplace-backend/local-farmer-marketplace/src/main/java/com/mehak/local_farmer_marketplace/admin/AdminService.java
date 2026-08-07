package com.mehak.local_farmer_marketplace.admin;

import com.mehak.local_farmer_marketplace.dto.AdminDashboardDTO;
import com.mehak.local_farmer_marketplace.entity.Order;
import com.mehak.local_farmer_marketplace.repository.CustomerRepository;
import com.mehak.local_farmer_marketplace.repository.FarmerRepository;
import com.mehak.local_farmer_marketplace.repository.OrderRepository;
import com.mehak.local_farmer_marketplace.repository.PaymentRepository;
import com.mehak.local_farmer_marketplace.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    @Autowired
    private FarmerRepository farmerRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    public AdminDashboardDTO getDashboard() {

        AdminDashboardDTO dashboard = new AdminDashboardDTO();

        // Dashboard Counts
        dashboard.setTotalFarmers(farmerRepository.count());
        dashboard.setTotalCustomers(customerRepository.count());
        dashboard.setTotalProducts(productRepository.count());
        dashboard.setTotalOrders(orderRepository.count());
        dashboard.setTotalPayments(paymentRepository.count());

        // Calculate Total Revenue
        double totalRevenue = 0.0;

        for (Order order : orderRepository.findAll()) {
            totalRevenue += order.getTotalAmount();
        }

        dashboard.setTotalRevenue(totalRevenue);

        return dashboard;
    }
}