package com.mehak.local_farmer_marketplace.dto;


import java.time.LocalDateTime;


public class PaymentDTO {


    private Long id;


    private String paymentMethod;


    private Double amount;


    private String paymentStatus;


    private LocalDateTime paymentDate;



    public PaymentDTO(){
    }



    public PaymentDTO(Long id,
                      String paymentMethod,
                      Double amount,
                      String paymentStatus,
                      LocalDateTime paymentDate){

        this.id=id;
        this.paymentMethod=paymentMethod;
        this.amount=amount;
        this.paymentStatus=paymentStatus;
        this.paymentDate=paymentDate;

    }



    public Long getId(){
        return id;
    }


    public void setId(Long id){
        this.id=id;
    }



    public String getPaymentMethod(){
        return paymentMethod;
    }


    public void setPaymentMethod(String paymentMethod){
        this.paymentMethod=paymentMethod;
    }



    public Double getAmount(){
        return amount;
    }


    public void setAmount(Double amount){
        this.amount=amount;
    }



    public String getPaymentStatus(){
        return paymentStatus;
    }


    public void setPaymentStatus(String paymentStatus){
        this.paymentStatus=paymentStatus;
    }



    public LocalDateTime getPaymentDate(){
        return paymentDate;
    }


    public void setPaymentDate(LocalDateTime paymentDate){
        this.paymentDate=paymentDate;
    }

}