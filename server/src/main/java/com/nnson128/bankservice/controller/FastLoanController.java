package com.nnson128.bankservice.controller;

import com.nnson128.bankservice.entity.FastLoan;
import com.nnson128.bankservice.service.itf.FastLoanService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/**
 * RESTful API v1 for Fast Loan Management
 * 
 * Endpoints:
 * GET    /api/v1/fast-loans              - Get all fast loans
 * POST   /api/v1/fast-loans              - Create new fast loan
 * GET    /api/v1/fast-loans/{id}         - Get fast loan by ID
 * PUT    /api/v1/fast-loans/{id}         - Update fast loan
 * DELETE /api/v1/fast-loans/{id}         - Delete fast loan
 */
@RestController
@RequestMapping("/api/v1/fast-loans")
@RequiredArgsConstructor
public class FastLoanController {

    private final FastLoanService fastLoanService;

    /**
     * Create new fast loan
     * POST /api/v1/fast-loans
     */
    @PostMapping
    public FastLoan createFastLoan(@RequestParam Long userId, @RequestBody FastLoan fastLoan) {
        try {
            return fastLoanService.createFastLoan(userId, fastLoan);
        } catch (RuntimeException e) {
            e.printStackTrace();
            return null;
        }
    }
}
