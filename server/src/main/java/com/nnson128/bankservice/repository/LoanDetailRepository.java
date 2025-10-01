package com.nnson128.bankservice.repository;

import com.nnson128.bankservice.entity.LoanDetail;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoanDetailRepository extends JpaRepository<LoanDetail, Long> {
}
