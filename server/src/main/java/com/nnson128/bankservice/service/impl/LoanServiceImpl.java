package com.nnson128.bankservice.service.impl;

import com.nnson128.bankservice.entity.*;
import com.nnson128.bankservice.repository.AccountRepository;
import com.nnson128.bankservice.repository.LoanOfferRepository;
import com.nnson128.bankservice.repository.LoanRepository;
import com.nnson128.bankservice.repository.UserRepository;
import com.nnson128.bankservice.service.itf.LoanService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class LoanServiceImpl implements LoanService {

    private final LoanRepository loanRepository;

    private final LoanOfferRepository loanOfferRepository;

    private final UserRepository userRepository;

    private final AccountRepository accountRepository;

    @Override
    public List<Loan> getLoans() {
        return loanRepository.findAll();
    }

    @Override
    public Loan createLoan(Long userId, Long loanOfferId) {
        // Log để debug
        System.out.println("🔍 LoanServiceImpl.createLoan called with userId: " + userId + ", loanOfferId: " + loanOfferId);
        
        // Kiểm tra tham số đầu vào
        if (userId == null) {
            System.out.println("❌ User ID is null!");
            throw new RuntimeException("User ID cannot be null");
        }
        if (loanOfferId == null) {
            System.out.println("❌ Loan Offer ID is null!");
            throw new RuntimeException("Loan Offer ID cannot be null");
        }

        // Kiểm tra xem người dùng có tồn tại không
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User does not exist"));

        // Kiểm tra xem người dùng đã có khoản vay chưa
        Loan existingLoan = loanRepository.findByUserId(userId);
        if (existingLoan != null) {
            throw new RuntimeException("User already has an existing loan");
        }

        // Lấy thông tin khoản vay từ LoanOffer
        LoanOffer loanOffer = loanOfferRepository.findById(loanOfferId)
                .orElseThrow(() -> new RuntimeException("Loan offer not found"));

        // Tạo mới khoản vay
        Loan loan = new Loan();
        loan.setLoanOffer(loanOffer);
        loan.setStatus("PENDING");
        loan.setLoanAmount(loanOffer.getMaxAmount());
        loan.setRemainingAmount(loanOffer.getMaxAmount());


        // Gán người dùng vào khoản vay (danh sách users)
        loan.setUsers(Collections.singletonList(user));  // Gán người dùng vào danh sách users của Loan

        // Lấy danh sách tài khoản ngân hàng của người dùng
        Set<AccountBank> accountBanks = accountRepository.findByUser_Id(userId);
        if (accountBanks == null || accountBanks.isEmpty()) {
            throw new RuntimeException("No bank accounts found for user");
        }

        // Cập nhật số dư của tài khoản ngân hàng (giả sử cập nhật tài khoản đầu tiên)
        AccountBank accountBank = accountBanks.iterator().next();  // Giả sử có ít nhất 1 tài khoản
        accountBank.setBalance(accountBank.getBalance().add(loanOffer.getMaxAmount()));

        // Lưu tài khoản ngân hàng và khoản vay
        accountRepository.save(accountBank); // Lưu tài khoản ngân hàng đã cập nhật
        Loan savedLoan = loanRepository.save(loan);  // Lưu khoản vay mới
        user.setLoan(savedLoan);
        userRepository.save(user);
        return savedLoan;
    }




    @Override
    public LoanDetail fastLoan(Long userId) {
        Set<AccountBank> accountBanks = accountRepository.findByUser_Id(userId);
        if (accountBanks != null) {
            throw new RuntimeException("Your account bank not exits");
        }

        return null;
    }

    @Override
    public boolean pay(Long userId, Long loanId) {
//        Set<AccountBank> accountBanks = accountRepository.findByUser_Id(userId);
//        LoanOffer = loanRepository.
//        for (AccountBank accountBank : accountBanks) {
//            if(accountBank.getBalance() < )
//        }
        return false;
    }







}
