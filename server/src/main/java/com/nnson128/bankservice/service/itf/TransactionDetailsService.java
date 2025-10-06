package com.nnson128.bankservice.service.itf;

import com.nnson128.bankservice.dto.TransactionDetailsDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDate;
import java.util.List;

public interface TransactionDetailsService {
    
    List<TransactionDetailsDTO> getTransactionsByUser(Long userId);
    
    Page<TransactionDetailsDTO> getTransactionsByUser(Long userId, Pageable pageable);
    
    List<TransactionDetailsDTO> getTransactionsByUserAndDateRange(Long userId, LocalDate startDate, LocalDate endDate);
    
    List<TransactionDetailsDTO> getTransactionsByUserAndAccount(Long userId, String accountNumber);
    
    TransactionDetailsDTO createTransaction(TransactionDetailsDTO transactionDetailsDTO);
    
    TransactionDetailsDTO getTransactionById(Long id);
}