package com.nnson128.bankservice.repository;

import com.nnson128.bankservice.entity.TransactionDetails;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TransactionDetailsRepository extends JpaRepository<TransactionDetails, Long> {
    
    List<TransactionDetails> findByUserIdOrderByCreatedAtDesc(Long userId);
    
    Page<TransactionDetails> findByUserIdOrderByCreatedAtDesc(Long userId, Pageable pageable);
    
    List<TransactionDetails> findByUserIdAndTransactionDateBetweenOrderByCreatedAtDesc(
        Long userId, LocalDate startDate, LocalDate endDate);
    
    @Query("SELECT t FROM TransactionDetails t WHERE t.userId = :userId AND " +
           "(t.fromAccount = :accountNumber OR t.toAccount = :accountNumber) " +
           "ORDER BY t.createdAt DESC")
    List<TransactionDetails> findByUserIdAndAccountNumberOrderByCreatedAtDesc(
        @Param("userId") Long userId, @Param("accountNumber") String accountNumber);
}