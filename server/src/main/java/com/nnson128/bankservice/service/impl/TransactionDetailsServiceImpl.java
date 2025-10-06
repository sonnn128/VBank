package com.nnson128.bankservice.service.impl;

import com.nnson128.bankservice.dto.TransactionDetailsDTO;
import com.nnson128.bankservice.entity.TransactionDetails;
import com.nnson128.bankservice.repository.TransactionDetailsRepository;
import com.nnson128.bankservice.service.itf.TransactionDetailsService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TransactionDetailsServiceImpl implements TransactionDetailsService {
    
    private final TransactionDetailsRepository transactionDetailsRepository;
    
    @Override
    public List<TransactionDetailsDTO> getTransactionsByUser(Long userId) {
        List<TransactionDetails> transactions = transactionDetailsRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return transactions.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    public Page<TransactionDetailsDTO> getTransactionsByUser(Long userId, Pageable pageable) {
        Page<TransactionDetails> transactions = transactionDetailsRepository.findByUserIdOrderByCreatedAtDesc(userId, pageable);
        return transactions.map(this::convertToDTO);
    }
    
    @Override
    public List<TransactionDetailsDTO> getTransactionsByUserAndDateRange(Long userId, LocalDate startDate, LocalDate endDate) {
        List<TransactionDetails> transactions = transactionDetailsRepository.findByUserIdAndTransactionDateBetweenOrderByCreatedAtDesc(userId, startDate, endDate);
        return transactions.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    public List<TransactionDetailsDTO> getTransactionsByUserAndAccount(Long userId, String accountNumber) {
        List<TransactionDetails> transactions = transactionDetailsRepository.findByUserIdAndAccountNumberOrderByCreatedAtDesc(userId, accountNumber);
        return transactions.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    public TransactionDetailsDTO createTransaction(TransactionDetailsDTO transactionDetailsDTO) {
        TransactionDetails transaction = convertToEntity(transactionDetailsDTO);
        TransactionDetails savedTransaction = transactionDetailsRepository.save(transaction);
        return convertToDTO(savedTransaction);
    }
    
    @Override
    public TransactionDetailsDTO getTransactionById(Long id) {
        TransactionDetails transaction = transactionDetailsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found with id: " + id));
        return convertToDTO(transaction);
    }
    
    private TransactionDetailsDTO convertToDTO(TransactionDetails transaction) {
        return TransactionDetailsDTO.builder()
                .id(transaction.getId())
                .userId(transaction.getUserId())
                .amount(transaction.getAmount())
                .bankNumber(transaction.getBankNumber())
                .description(transaction.getDescription())
                .transactionDate(transaction.getTransactionDate())
                .transactionType(transaction.getTransactionType())
                .fromAccount(transaction.getFromAccount())
                .toAccount(transaction.getToAccount())
                .status(transaction.getStatus())
                .createdAt(transaction.getCreatedAt())
                .build();
    }
    
    private TransactionDetails convertToEntity(TransactionDetailsDTO dto) {
        return TransactionDetails.builder()
                .id(dto.getId())
                .userId(dto.getUserId())
                .amount(dto.getAmount())
                .bankNumber(dto.getBankNumber())
                .description(dto.getDescription())
                .transactionDate(dto.getTransactionDate())
                .transactionType(dto.getTransactionType())
                .fromAccount(dto.getFromAccount())
                .toAccount(dto.getToAccount())
                .status(dto.getStatus())
                .createdAt(dto.getCreatedAt())
                .build();
    }
}