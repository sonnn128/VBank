package com.nnson128.bankservice.controller;

import com.nnson128.bankservice.dto.UserDTO;
import com.nnson128.bankservice.dto.response.ApiResponse;
import com.nnson128.bankservice.entity.User;
import com.nnson128.bankservice.repository.UserRepository;
import com.nnson128.bankservice.service.itf.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PostAuthorize;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

/**
 * RESTful API v1 for User Management
 * 
 * Endpoints:
 * GET    /api/v1/users              - Get all users (paginated)
 * GET    /api/v1/users/{id}         - Get user by ID
 * POST   /api/v1/users              - Create new user
 * PUT    /api/v1/users/{id}         - Update user
 * DELETE /api/v1/users/{id}         - Delete user
 * GET    /api/v1/users/search       - Search users
 * PATCH  /api/v1/users/{id}/status  - Update user status
 */
@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;
    private final UserRepository userRepository;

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
     * Create new user
     * POST /api/v1/users
     */
    @PostMapping
    public ResponseEntity<ApiResponse<UserDTO>> createUser(@Valid @RequestBody UserDTO user){
        try {
            UserDTO createdUser = userService.createUser(user);
            return success(createdUser, "User created successfully", HttpStatus.CREATED);
        } catch (IllegalArgumentException e) {
            return badRequest(e.getMessage());
        } catch (Exception e) {
            return internalError("Failed to create user: " + e.getMessage());
        }
    }

    /**
     * Get user by ID
     * GET /api/v1/users/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<UserDTO>> getUserById(@PathVariable Long id){
        try {
            UserDTO user = userService.getUser(id);
            if (user == null) {
                return notFound("User not found with ID: " + id);
            }
            return success(user, "User retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve user: " + e.getMessage());
        }
    }


    /**
     * Delete user
     * DELETE /api/v1/users/{id}
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteUser(@PathVariable Long id){
        try{
            boolean deleted = userService.deleteUser(id);
            if (!deleted) {
                return notFound("User not found with ID: " + id);
            }
            return success(null, "User deleted successfully");
        } catch (Exception e) {
            return internalError("Failed to delete user: " + e.getMessage());
        }
    }

    /**
     * Update user
     * PUT /api/v1/users/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<UserDTO>> updateUser(@PathVariable Long id, @Valid @RequestBody UserDTO user){
        try{
            UserDTO updatedUser = userService.updateUser(id, user);
            if (updatedUser == null) {
                return notFound("User not found with ID: " + id);
            }
            return success(updatedUser, "User updated successfully");
        } catch (IllegalArgumentException e) {
            return badRequest(e.getMessage());
        } catch (Exception e) {
            return internalError("Failed to update user: " + e.getMessage());
        }
    }

    /**
     * Get all users with pagination
     * GET /api/v1/users
     */
    @GetMapping
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<Page<User>>> getAllUsers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt,desc") String sort,
            @RequestParam(required = false) String search) {
        try {
            Sort sortObj = Sort.by(sort.split(",")[0]);
            if (sort.contains("desc")) {
                sortObj = sortObj.descending();
            } else {
                sortObj = sortObj.ascending();
            }
            
            Pageable pageable = PageRequest.of(page, size, sortObj);
            Page<User> users = userRepository.findAll(pageable);
            
            return success(users, "Users retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve users: " + e.getMessage());
        }
    }

    /**
     * Search users by various criteria
     * GET /api/v1/users/search
     */
    @GetMapping("/search")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<List<UserDTO>>> searchUsers(
            @RequestParam(required = false) String username,
            @RequestParam(required = false) String email,
            @RequestParam(required = false) String fullName,
            @RequestParam(required = false) String phoneNumber) {
        try {
            List<UserDTO> users = userService.searchUsers(username, email, fullName, phoneNumber);
            return success(users, "Users found successfully");
        } catch (Exception e) {
            return internalError("Failed to search users: " + e.getMessage());
        }
    }

    /**
     * Generate test users (for development only)
     * POST /api/v1/users/generate
     */
    @PostMapping("/generate")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<List<UserDTO>>> generateUsers() {
        try {
            List<UserDTO> users = userService.create100Users();
            return success(users, "Test users generated successfully");
        } catch (Exception e) {
            return internalError("Failed to generate users: " + e.getMessage());
        }
    }

    /**
     * Get user registration statistics by day
     * GET /api/v1/users/statistics/registration-by-day
     */
    @GetMapping("/statistics/registration-by-day")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<List<Long>>> getUserRegistrationCountByDayOfMonth(
            @RequestParam int year, @RequestParam int month) {
        try {
            List<Long> dailyUserCounts = userService.getUserRegistrationCountByMonthAndDay(year, month);
            return success(dailyUserCounts, "Daily registration count retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve registration statistics: " + e.getMessage());
        }
    }

    /**
     * Get user full name by username
     * GET /api/v1/users/username/{username}/fullname
     */
    @GetMapping("/username/{username}/fullname")
    public ResponseEntity<ApiResponse<String>> getFullName(@PathVariable String username) {
        try {
            String fullName = userService.getFullName(username);
            return success(fullName, "Full name retrieved successfully");
        } catch (Exception e) {
            return notFound("User not found with username: " + username);
        }
    }

    /**
     * Get user by username
     * GET /api/v1/users/username/{username}
     */
    @GetMapping("/username/{username}")
    public ResponseEntity<ApiResponse<User>> getUserByUsername(@PathVariable String username){
        try {
            User user = userService.getUserByUserName(username);
            if (user == null) {
                return notFound("User not found with username: " + username);
            }
            return success(user, "User retrieved successfully");
        } catch (Exception e) {
            return internalError("Failed to retrieve user: " + e.getMessage());
        }
    }

    /**
     * Update user password
     * PUT /api/v1/users/username/{username}/password
     */
    @PutMapping("/username/{username}/password")
    public ResponseEntity<ApiResponse<Void>> updatePassword(
            @PathVariable String username, 
            @RequestParam String password) {
        try{
            userService.updatePassword(username, password);
            return success(null, "Password updated successfully");
        } catch (Exception e) {
            return badRequest("Failed to update password: " + e.getMessage());
        }
    }

    /**
     * Get user email for password recovery
     * GET /api/v1/users/username/{username}/email
     */
    @GetMapping("/username/{username}/email")
    public ResponseEntity<ApiResponse<String>> getUserEmail(@PathVariable String username) {
        try{
            String email = userService.getEmailByUsername(username);
            return success(email, "Email retrieved successfully");
        } catch (Exception e) {
            return notFound("User not found with username: " + username);
        }
    }

    /**
     * Update user status (enable/disable)
     * PATCH /api/v1/users/{id}/status
     */
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<UserDTO>> updateUserStatus(
            @PathVariable Long id, 
            @RequestParam Boolean isActive) {
        try {
            UserDTO user = userService.updateUserStatus(id, isActive);
            if (user == null) {
                return notFound("User not found with ID: " + id);
            }
            return success(user, "User status updated successfully");
        } catch (Exception e) {
            return internalError("Failed to update user status: " + e.getMessage());
        }
    }
}
