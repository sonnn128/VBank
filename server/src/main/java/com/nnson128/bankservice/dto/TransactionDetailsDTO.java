package com.nnson128.bankservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TransactionDetailsDTO {
    
    private Long id;
    private Long userId;
    private BigDecimal amount;
    private String bankNumber;
    private String description;
    private LocalDate transactionDate;
    private String transactionType;
    private String fromAccount;
    private String toAccount;
    private String status;
    private LocalDateTime createdAt;
}
