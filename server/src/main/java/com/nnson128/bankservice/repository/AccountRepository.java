package com.nnson128.bankservice.repository;

import com.nnson128.bankservice.entity.AccountBank;
import com.nnson128.bankservice.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Set;

@Repository
public interface AccountRepository extends JpaRepository<AccountBank, Long> {
    AccountBank findByAccountNumber(String accountNumber);
    Set<AccountBank> findByUser_Id(Long userId);
    AccountBank getUserByAccountNumber(String accountNumber);
}
