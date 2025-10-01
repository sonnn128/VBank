package com.nnson128.bankservice.service.itf;

import com.nnson128.bankservice.entity.FastLoan;
import org.springframework.stereotype.Service;

@Service
public interface FastLoanService {
    public FastLoan createFastLoan(Long userId, FastLoan fastLoan);
}
