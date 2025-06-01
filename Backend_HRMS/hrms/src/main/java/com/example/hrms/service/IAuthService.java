package com.example.hrms.service;

import org.springframework.stereotype.Service;

import com.example.hrms.dto.LoginRequest;
import com.example.hrms.dto.RegisterRequest;

//Interface
public interface IAuthService {
	
 void registerUser(RegisterRequest registerRequest);
 
 String loginUser(LoginRequest loginRequest);
 
 
 
}

