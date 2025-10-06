    package com.nnson128.bankservice.entity;

    import jakarta.persistence.*;
    import lombok.Data;

    import java.math.BigDecimal;

    @Entity
    @Table(name = "loan_offers")
    @Data
    public class LoanOffer {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long offerId;

        @Column(name = "name")
        private String name;

        @Column(name = "description")
        private String description;

        @Column(name = "interest_rate")
        private BigDecimal interestRate;

        @Column(name = "max_amount")
        private BigDecimal maxAmount;

        @Column(name = "term_months")
        private Integer termMonths;

        @Column(name = "is_active")
        private Boolean isActive = true;

        // Getters and Setters
    }
