package com.nnson128.bankservice.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "transaction_details")
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TransactionDetails {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "user_id")
    private Long userId;
    
    @Column(name = "amount")
    private BigDecimal amount;
    
    @Column(name = "bank_number")
    private String bankNumber;
    
    @Column(name = "description")
    private String description;
    
    @Column(name = "transaction_date")
    private LocalDate transactionDate;
    
    @Column(name = "transaction_type")
    private String transactionType; // TRANSFER, DEPOSIT, WITHDRAWAL, LOAN
    
    @Column(name = "from_account")
    private String fromAccount;
    
    @Column(name = "to_account")
    private String toAccount;
    
    @Column(name = "status")
    private String status; // COMPLETED, PENDING, FAILED
    
    @Column(name = "created_at")
    @CreationTimestamp
    private LocalDateTime createdAt;
}