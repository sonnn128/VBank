package com.nnson128.bankservice.request;

import lombok.Data;

@Data
public class CreateLoanRequest {
    private Long userId;
    private Long loanOfferId;
    private Double amount;
    private String description;
}
