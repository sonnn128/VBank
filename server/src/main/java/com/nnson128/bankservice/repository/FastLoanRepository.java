package com.nnson128.bankservice.repository;

import com.nnson128.bankservice.entity.FastLoan;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FastLoanRepository extends JpaRepository<FastLoan, Long> {
}
