package com.nnson128.bankservice.repository;

import com.nnson128.bankservice.entity.LoanOffer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoanOfferRepository extends JpaRepository<LoanOffer, Long> {
}
