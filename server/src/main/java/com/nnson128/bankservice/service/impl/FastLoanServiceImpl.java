package com.nnson128.bankservice.service.impl;

import com.nnson128.bankservice.entity.AccountBank;
import com.nnson128.bankservice.entity.FastLoan;
import com.nnson128.bankservice.entity.User;
import com.nnson128.bankservice.repository.AccountRepository;
import com.nnson128.bankservice.repository.FastLoanRepository;
import com.nnson128.bankservice.repository.UserRepository;
import com.nnson128.bankservice.service.itf.FastLoanService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Set;

@Service
@RequiredArgsConstructor
public class FastLoanServiceImpl implements FastLoanService {
    private final FastLoanRepository fastLoanRepository;

    private final AccountRepository accountRepository;

    private final UserRepository userRepository;


    @Override
    public FastLoan createFastLoan(Long userId,FastLoan fastLoan) {
        User user = userRepository.findById(userId).orElseThrow( () -> new RuntimeException("User not found"));
        if(user.getFastLoan() != null) throw new RuntimeException("Fast loan already exists");
        fastLoan.setUser(user);
        Set<AccountBank> bank = accountRepository.findByUser_Id(userId);
        if(bank.isEmpty()){
            throw new RuntimeException("User " + user.getUsername() + " not exits banks");
        }

        for(AccountBank accountBank : bank){
            accountBank.setBalance(accountBank.getBalance().add(fastLoan.getLoanAmount()));
            System.out.println(accountBank.getBalance().add(fastLoan.getLoanAmount()));
            break;
        }
        return fastLoanRepository.save(fastLoan);
    }
}
