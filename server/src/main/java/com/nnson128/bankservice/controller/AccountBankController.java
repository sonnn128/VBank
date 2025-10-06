package com.nnson128.bankservice.controller;

import com.nnson128.bankservice.dto.AccountBankDTO;
import com.nnson128.bankservice.dto.TransferDTO;
import com.nnson128.bankservice.dto.UserDTO;
import com.nnson128.bankservice.dto.response.ApiResponse;
import com.nnson128.bankservice.dto.response.ResponseData;
import com.nnson128.bankservice.entity.AccountBank;
import com.nnson128.bankservice.entity.enum_.AccountName;
import com.nnson128.bankservice.repository.AccountRepository;
import com.nnson128.bankservice.service.itf.AccountBankService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * RESTful API v1 for Account Management
 * 
 * Endpoints:
 * GET    /api/v1/accounts              - Get all accounts (paginated)
 * GET    /api/v1/accounts/{id}         - Get account by ID
 * POST   /api/v1/accounts              - Create new account
 * PUT    /api/v1/accounts/{id}         - Update account
 * DELETE /api/v1/accounts/{id}         - Delete account
 * GET    /api/v1/accounts/{id}/balance - Get account balance
 * POST   /api/v1/accounts/transfer     - Transfer money
 * GET    /api/v1/accounts/search       - Search accounts
 */
@RestController
@RequestMapping("/api/v1/accounts")
@RequiredArgsConstructor
public class AccountBankController {
    private final AccountBankService accountBankService;
    private final AccountRepository accountRepository;

    // Helper methods for consistent response handling
    private <T> ResponseEntity<ApiResponse<T>> createResponse(T data, String message, HttpStatus status) {
        ApiResponse<T> response = ApiResponse.<T>builder()
                .code(status.value())
                .message(message)
                .result(data)
                .build();
        return ResponseEntity.status(status).body(response);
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
     * Create new account
     * POST /api/v1/accounts
     */
    @PostMapping
    public ResponseEntity<ApiResponse<AccountBankDTO>> createAccount(
            @RequestBody AccountBankDTO accountBank, 
            @RequestParam long userId) {
        try {
            AccountBankDTO createdAccount = accountBankService.createAccountBank(accountBank, userId);
            return success(createdAccount, "Account created successfully", HttpStatus.CREATED);
        } catch (IllegalArgumentException e) {
            return badRequest(e.getMessage());
        } catch (Exception e) {
            return internalError("Failed to create account: " + e.getMessage());
        }
    }

    /**
     * Get all accounts for a user
     * GET /api/v1/accounts/user/{userId}
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<AccountBankDTO>>> getAccountsByUser(@PathVariable Long userId) {
        try {
            List<AccountBankDTO> accounts = accountBankService.getAccountsByUser(userId);
            return success(accounts, "Accounts retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve accounts: " + e.getMessage());
        }
    }

    /**
     * Get account by ID
     * GET /api/v1/accounts/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<AccountBankDTO>> getAccountById(@PathVariable Long id) {
        try {
            AccountBankDTO account = accountBankService.getAccountBank(id);
            if (account == null) {
                return notFound("Account not found with ID: " + id);
            }
            return success(account, "Account retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve account: " + e.getMessage());
        }
    }

    /**
     * Transfer money between accounts
     * POST /api/v1/accounts/transfer
     */
    @PostMapping("/transfer")
    public ResponseEntity<ApiResponse<AccountBankDTO>> transfer(@RequestBody TransferDTO transferDTO) {
        try {
            AccountBankDTO result = accountBankService.transferMoney(
                transferDTO.from, 
                transferDTO.to, 
                transferDTO.description, 
                transferDTO.amount
            );
            return success(result, "Transfer completed successfully");
        } catch (IllegalArgumentException e) {
            return badRequest(e.getMessage());
        } catch (Exception e) {
            return internalError("Transfer failed: " + e.getMessage());
        }
    }


    /**
     * Get account by account number
     * GET /api/v1/accounts/account-number/{accountNumber}
     */
    @GetMapping("/account-number/{accountNumber}")
    public ResponseEntity<ApiResponse<Object>> getAccountByAccountNumber(@PathVariable String accountNumber) {
        try {
            // Use repository directly to find account by account number
            AccountBank account = accountRepository.findByAccountNumber(accountNumber);
            if (account == null) {
                return notFound("Account not found with number: " + accountNumber);
            }
            
            // Create a simple response object with account and user info
            Map<String, Object> response = new HashMap<>();
            response.put("id", account.getId());
            response.put("accountNumber", account.getAccountNumber());
            response.put("accountName", account.getAccountName());
            response.put("accountType", account.getAccountName()); // Add accountType for frontend compatibility
            response.put("balance", account.getBalance());
            response.put("createdAt", account.getCreatedAt());
            
            // Include user information
            if (account.getUser() != null) {
                Map<String, Object> userInfo = new HashMap<>();
                userInfo.put("id", account.getUser().getId());
                userInfo.put("username", account.getUser().getUsername());
                userInfo.put("firstName", account.getUser().getFirstName());
                userInfo.put("lastName", account.getUser().getLastName());
                userInfo.put("email", account.getUser().getEmail());
                userInfo.put("phone", account.getUser().getPhone());
                response.put("user", userInfo);
            }
            
            return success(response, "Account retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve account: " + e.getMessage());
        }
    }

    /**
     * Get user name by account number
     * GET /api/v1/accounts/account-number/{accountNumber}/user-name
     */
    @GetMapping("/account-number/{accountNumber}/user-name")
    public ResponseEntity<ApiResponse<String>> getUserNameByAccountNumber(@PathVariable String accountNumber) {
        try {
            String userName = accountBankService.getNameUser(accountNumber);
            return success(userName, "User name retrieved successfully");
        } catch (Exception e) {
            return notFound("Account not found with number: " + accountNumber);
        }
    }

    /**
     * Get all account types
     * GET /api/v1/accounts/types
     */
    @GetMapping("/types")
    public ResponseEntity<ApiResponse<List<AccountName>>> getAccountTypes() {
        try {
            List<AccountName> accountTypes = Arrays.asList(AccountName.values());
            return success(accountTypes, "Account types retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve account types: " + e.getMessage());
        }
    }
}
