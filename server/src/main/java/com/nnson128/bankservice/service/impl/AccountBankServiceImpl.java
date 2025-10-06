package com.nnson128.bankservice.service.impl;

import com.nnson128.bankservice.dto.AccountBankDTO;
import com.nnson128.bankservice.entity.AccountBank;
import com.nnson128.bankservice.entity.TransactionDetails;
import com.nnson128.bankservice.entity.User;
import com.nnson128.bankservice.repository.AccountRepository;
import com.nnson128.bankservice.repository.TransactionDetailsRepository;
import com.nnson128.bankservice.repository.UserRepository;
import com.nnson128.bankservice.service.itf.AccountBankService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AccountBankServiceImpl implements AccountBankService {

    private final AccountRepository accountRepository;

    private final UserRepository userRepository;

    private final TransactionDetailsRepository transactionDetailsRepository;

    // Helper methods to convert between AccountBank and AccountBankDTO
    private AccountBank convertToEntity(AccountBankDTO accountBankDTO) {
        AccountBank accountBank = new AccountBank();
        accountBank.setAccountName(accountBankDTO.getAccountName());
        accountBank.setBalance(accountBankDTO.getBalance());
        return accountBank;
    }

    private AccountBankDTO convertToDTO(AccountBank accountBank) {
        AccountBankDTO accountBankDTO = new AccountBankDTO();
        accountBankDTO.setId(accountBank.getId());
        accountBankDTO.setAccountNumber(accountBank.getAccountNumber());
        accountBankDTO.setAccountName(accountBank.getAccountName());
        accountBankDTO.setBalance(accountBank.getBalance());
        accountBankDTO.setCreatedAt(accountBank.getCreatedAt());
        if (accountBank.getUser() != null) {
            accountBankDTO.setUserId(accountBank.getUser().getId());
        }
        return accountBankDTO;
    }


    @Override
    public AccountBankDTO createAccountBank(AccountBankDTO accountBank, long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new RuntimeException("user not found"));
        
        // Check if user already has an account of this type
        Set<AccountBank> existingAccounts = accountRepository.findByUser_Id(id);
        boolean hasAccountType = existingAccounts.stream()
            .anyMatch(acc -> acc.getAccountName().equals(accountBank.getAccountName()));
        
        if (hasAccountType) {
            throw new RuntimeException("Bạn đã có tài khoản loại " + accountBank.getAccountName() + ". Mỗi loại tài khoản chỉ được tạo một lần.");
        }
        
        AccountBank accountBankEntity = convertToEntity(accountBank);
        accountBankEntity.setUser(user);
        accountBankEntity.setBalance(BigDecimal.valueOf(00.00));
        
        // Generate unique account number
        String accountNumber = generateAccountNumber();
        accountBankEntity.setAccountNumber(accountNumber);
        
        accountRepository.save(accountBankEntity);
        accountBank.setUserId(id);
        accountBank.setAccountNumber(accountNumber);
        return accountBank;
    }
    
    private String generateAccountNumber() {
        // Generate a 10-digit account number
        long timestamp = System.currentTimeMillis();
        // Take last 8 digits of timestamp and add random 2 digits
        String baseNumber = String.valueOf(timestamp).substring(String.valueOf(timestamp).length() - 8);
        int randomSuffix = (int) (Math.random() * 100);
        return baseNumber + String.format("%02d", randomSuffix);
    }

    @Override
    public AccountBankDTO getAccountBank(long id) {
        AccountBank accountBank = accountRepository.findById(id).orElseThrow(() -> new RuntimeException("bank not found"));
        AccountBankDTO accountBankDTO = convertToDTO(accountBank);
        accountBankDTO.setUserId(id);
        return accountBankDTO;
    }

    @Override
    public AccountBankDTO updateAccountBank(long id, AccountBankDTO accountBank) {
        AccountBank accountBankEntity = convertToEntity(accountBank);
        accountBankEntity.setId(id);
        accountRepository.save(accountBankEntity);
        accountBank.setUserId(id);
        return accountBank;
    }

    @Override
    public boolean deleteAccountBank(long id) {

        AccountBank accountBank = accountRepository.findById(id).orElseThrow(() -> new RuntimeException("user not found"));
        accountRepository.delete(accountBank);
        return true;
    }

    @Override
    public AccountBankDTO transferMoney(String from, String to,String description, BigDecimal amount) {
        AccountBank bank = accountRepository.findByAccountNumber(from);
        if (bank == null) {
            throw new RuntimeException("user source not found");
        }
        AccountBank accountBank = accountRepository.findByAccountNumber(to);
        
        // Get current user from SecurityContext
        String authenticationName = SecurityContextHolder.getContext().getAuthentication().getName();
        System.out.println("Authentication name: " + authenticationName);
        System.out.println("Source account user ID: " + bank.getUser().getId());
        System.out.println("Source account user username: " + bank.getUser().getUsername());
        
        User currentUser = userRepository.findByUsername(authenticationName)
            .orElseThrow(() -> new RuntimeException("Current user not found"));
        
        System.out.println("Current user ID: " + currentUser.getId());
        System.out.println("Current user username: " + currentUser.getUsername());
        
        // Check if the account belongs to the current user
        if (!bank.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Invalid authentication - account does not belong to current user");
        }
        
        if(from.equals(to)) {
            throw new RuntimeException("duplicate from and to");
        }
        if (accountBank == null) {
            throw new RuntimeException("user destination not found");
        }
        if (bank.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("user balance is less than current balance");
        }
        accountBank.setBalance(accountBank.getBalance().add(amount));
        accountRepository.save(accountBank);
        bank.setBalance(bank.getBalance().subtract(amount));
        accountRepository.save(bank);
        
        // Create transaction record for sender
        TransactionDetails senderTransaction = TransactionDetails.builder()
                .userId(bank.getUser().getId())
                .amount(amount.negate()) // Negative amount for outgoing
                .bankNumber(from)
                .description(description.isEmpty() ? 
                    "Chuyển tiền đến " + to : description)
                .transactionDate(LocalDate.now())
                .transactionType("TRANSFER")
                .fromAccount(from)
                .toAccount(to)
                .status("COMPLETED")
                .build();
        transactionDetailsRepository.save(senderTransaction);
        
        // Create transaction record for receiver
        TransactionDetails receiverTransaction = TransactionDetails.builder()
                .userId(accountBank.getUser().getId())
                .amount(amount) // Positive amount for incoming
                .bankNumber(to)
                .description(description.isEmpty() ? 
                    "Nhận tiền từ " + from : description)
                .transactionDate(LocalDate.now())
                .transactionType("TRANSFER")
                .fromAccount(from)
                .toAccount(to)
                .status("COMPLETED")
                .build();
        transactionDetailsRepository.save(receiverTransaction);
        
        return convertToDTO(bank);
    }


    @Override
    public Set<AccountBank> findAccountBank(Long userId){
        Set<AccountBank> accountBank = accountRepository.findByUser_Id(userId);
        if(accountBank.isEmpty()) return Set.of();
        String authenticationName = SecurityContextHolder.getContext().getAuthentication().getName();
        for(AccountBank accountBankEntity : accountBank){
            String username = accountBankEntity.getUser().getUsername();
            if(!authenticationName.equals(username)) throw new RuntimeException("Invalid authentication");
        }
        return accountRepository.findByUser_Id(userId);
    }

    @Override
    public String getNameUser(String accountNumber) {
        AccountBank accountBank = accountRepository.findByAccountNumber(accountNumber);
        if(accountBank == null) throw new RuntimeException("User not found please re-enter!");
        User user = accountBank.getUser();
        return user.getLastName() + " " + user.getFirstName() ;
    }

    @Override
    public List<AccountBankDTO> getAccountsByUser(Long userId) {
        Set<AccountBank> accounts = accountRepository.findByUser_Id(userId);
        return accounts.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

}
