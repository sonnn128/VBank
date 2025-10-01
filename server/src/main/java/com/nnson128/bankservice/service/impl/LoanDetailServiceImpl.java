package com.nnson128.bankservice.service.impl;

import com.nnson128.bankservice.entity.LoanDetail;
import com.nnson128.bankservice.repository.LoanDetailRepository;
import com.nnson128.bankservice.service.itf.LoanDetailService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LoanDetailServiceImpl implements LoanDetailService {

    private final LoanDetailRepository loanDetailRepository;

    @Override
    public List<LoanDetail> findAll() {
        return loanDetailRepository.findAll();
    }

    @Override
    public LoanDetail createLoanDetail(LoanDetail loanDetail) {
        return loanDetailRepository.save(loanDetail);
    }
}
