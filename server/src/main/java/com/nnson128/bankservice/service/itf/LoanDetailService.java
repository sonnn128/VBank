package com.nnson128.bankservice.service.itf;

import com.nnson128.bankservice.entity.LoanDetail;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface LoanDetailService {
    public List<LoanDetail> findAll();
    public LoanDetail createLoanDetail(LoanDetail loanDetail);
}
