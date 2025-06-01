package com.example.hrms.dto;

import lombok.Data;

@Data
public class RegisterRequest {
	
    private String fullName;
    private String phoneNumber;
    private String email;
    private String password;
    private String role; 
    
    
    public RegisterRequest() {}

    public RegisterRequest(String name, String email, String password) {
        this.fullName = fullName;
        this.email = email;
        this.password = password;
    }

}