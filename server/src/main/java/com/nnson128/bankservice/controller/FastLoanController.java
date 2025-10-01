package com.nnson128.bankservice.controller;

import com.nnson128.bankservice.entity.FastLoan;
import com.nnson128.bankservice.service.itf.FastLoanService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/fastLoan")
@RequiredArgsConstructor
public class FastLoanController {

    private final FastLoanService fastLoanService;

    @PostMapping("/{id}")
    public FastLoan post(@PathVariable Long id, @RequestBody FastLoan fastLoan) {
        try {
            return fastLoanService.createFastLoan(id,fastLoan);
        }
        catch (RuntimeException e) {
            e.printStackTrace();
            return null;
        }
    }
}
