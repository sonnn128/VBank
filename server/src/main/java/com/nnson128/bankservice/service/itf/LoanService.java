package com.nnson128.bankservice.service.itf;

import com.nnson128.bankservice.entity.Loan;
import com.nnson128.bankservice.entity.LoanDetail;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface LoanService {
    public List<Loan> getLoans();
    public Loan createLoan(Long userId, Long loanOfferId);
    public LoanDetail fastLoan(Long userId);

    boolean pay(Long userId, Long loanId);
}
