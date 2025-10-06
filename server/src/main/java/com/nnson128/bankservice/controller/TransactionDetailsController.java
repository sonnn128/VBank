package com.nnson128.bankservice.controller;

import com.nnson128.bankservice.dto.TransactionDetailsDTO;
import com.nnson128.bankservice.dto.response.ApiResponse;
import com.nnson128.bankservice.service.itf.TransactionDetailsService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/transactions")
@RequiredArgsConstructor
public class TransactionDetailsController {
    
    private final TransactionDetailsService transactionDetailsService;
    
    private <T> ResponseEntity<ApiResponse<T>> createResponse(T data, String message, HttpStatus status) {
        ApiResponse<T> response = new ApiResponse<>();
        response.setCode(status.value());
        response.setMessage(message);
        response.setResult(data);
        return new ResponseEntity<>(response, status);
    }

    private <T> ResponseEntity<ApiResponse<T>> success(T data, String message) {
        return createResponse(data, message, HttpStatus.OK);
    }

    private <T> ResponseEntity<ApiResponse<T>> success(T data, String message, HttpStatus status) {
        return createResponse(data, message, status);
    }

    private <T> ResponseEntity<ApiResponse<T>> error(String message, HttpStatus status) {
        return createResponse(null, message, status);
    }

    private <T> ResponseEntity<ApiResponse<T>> badRequest(String message) {
        return error(message, HttpStatus.BAD_REQUEST);
    }

    private <T> ResponseEntity<ApiResponse<T>> notFound(String message) {
        return error(message, HttpStatus.NOT_FOUND);
    }

    private <T> ResponseEntity<ApiResponse<T>> internalError(String message) {
        return error(message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    
    /**
     * Get all transactions for a user
     * GET /api/v1/transactions/user/{userId}
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<TransactionDetailsDTO>>> getTransactionsByUser(@PathVariable Long userId) {
        try {
            List<TransactionDetailsDTO> transactions = transactionDetailsService.getTransactionsByUser(userId);
            return success(transactions, "Transactions retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve transactions: " + e.getMessage());
        }
    }
    
    /**
     * Get transactions for a user with pagination
     * GET /api/v1/transactions/user/{userId}?page=0&size=10
     */
    @GetMapping("/user/{userId}/paged")
    public ResponseEntity<ApiResponse<Page<TransactionDetailsDTO>>> getTransactionsByUserPaged(
            @PathVariable Long userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            Page<TransactionDetailsDTO> transactions = transactionDetailsService.getTransactionsByUser(userId, pageable);
            return success(transactions, "Transactions retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve transactions: " + e.getMessage());
        }
    }
    
    /**
     * Get transactions for a user by date range
     * GET /api/v1/transactions/user/{userId}/date-range?startDate=2025-01-01&endDate=2025-12-31
     */
    @GetMapping("/user/{userId}/date-range")
    public ResponseEntity<ApiResponse<List<TransactionDetailsDTO>>> getTransactionsByDateRange(
            @PathVariable Long userId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        try {
            List<TransactionDetailsDTO> transactions = transactionDetailsService.getTransactionsByUserAndDateRange(userId, startDate, endDate);
            return success(transactions, "Transactions retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve transactions: " + e.getMessage());
        }
    }
    
    /**
     * Get transactions for a user by account number
     * GET /api/v1/transactions/user/{userId}/account/{accountNumber}
     */
    @GetMapping("/user/{userId}/account/{accountNumber}")
    public ResponseEntity<ApiResponse<List<TransactionDetailsDTO>>> getTransactionsByAccount(
            @PathVariable Long userId,
            @PathVariable String accountNumber) {
        try {
            List<TransactionDetailsDTO> transactions = transactionDetailsService.getTransactionsByUserAndAccount(userId, accountNumber);
            return success(transactions, "Transactions retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve transactions: " + e.getMessage());
        }
    }
    
    /**
     * Get transaction by ID
     * GET /api/v1/transactions/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TransactionDetailsDTO>> getTransactionById(@PathVariable Long id) {
        try {
            TransactionDetailsDTO transaction = transactionDetailsService.getTransactionById(id);
            return success(transaction, "Transaction retrieved successfully");
        } catch (Exception e) {
            return notFound("Transaction not found with id: " + id);
        }
    }
    
    /**
     * Create new transaction
     * POST /api/v1/transactions
     */
    @PostMapping
    public ResponseEntity<ApiResponse<TransactionDetailsDTO>> createTransaction(@RequestBody TransactionDetailsDTO transactionDetailsDTO) {
        try {
            TransactionDetailsDTO createdTransaction = transactionDetailsService.createTransaction(transactionDetailsDTO);
            return success(createdTransaction, "Transaction created successfully", HttpStatus.CREATED);
        } catch (Exception e) {
            return internalError("Failed to create transaction: " + e.getMessage());
        }
    }
}