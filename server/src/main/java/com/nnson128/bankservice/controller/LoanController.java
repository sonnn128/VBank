package com.nnson128.bankservice.controller;

import com.nnson128.bankservice.entity.Loan;
import com.nnson128.bankservice.request.CreateLoanRequest;
import com.nnson128.bankservice.service.itf.LoanService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * RESTful API v1 for Loan Management
 * 
 * Endpoints:
 * GET    /api/v1/loans              - Get all loans
 * POST   /api/v1/loans              - Create new loan
 * GET    /api/v1/loans/{id}         - Get loan by ID
 * PUT    /api/v1/loans/{id}         - Update loan
 * DELETE /api/v1/loans/{id}         - Delete loan
 */
@RestController
@RequestMapping("/api/v1/loans")
@RequiredArgsConstructor
public class LoanController {

    private final LoanService loanService;

    /**
     * Create new loan
     * POST /api/v1/loans
     */
    @PostMapping
    public Loan createLoan(@RequestBody CreateLoanRequest request) {
        return loanService.createLoan(request.getUserId(), request.getLoanOfferId());
    }

    /**
     * Get all loans
     * GET /api/v1/loans
     */
    @GetMapping
    public List<Loan> getAllLoans() {
        return loanService.getLoans();
    }
}
