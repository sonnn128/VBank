package com.nnson128.bankservice.payment;

import com.nnson128.bankservice.dto.response.ApiResponse;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.view.RedirectView;

/**
 * RESTful API v1 for Payment Management
 * 
 * Endpoints:
 * GET    /api/v1/payments/vn-pay          - Create VNPay payment
 * GET    /api/v1/payments/vn-pay-callback - Handle VNPay callback
 */
@RestController
@RequestMapping("/api/v1/payments")
@RequiredArgsConstructor
public class PaymentController {
    private final PaymentService paymentService;

    /**
     * Create VNPay payment
     * GET /api/v1/payments/vn-pay
     */
    @GetMapping("/vn-pay")
    public ApiResponse<PaymentDTO.VNPayResponse> createVnPayPayment(HttpServletRequest request) {
        return ApiResponse.<PaymentDTO.VNPayResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Payment URL created successfully")
                .result(paymentService.createVnPayPayment(request))
                .build();
    }

    /**
     * Handle VNPay payment callback
     * GET /api/v1/payments/vn-pay-callback
     */
    @GetMapping("/vn-pay-callback")
    public RedirectView handleVnPayCallback(HttpServletRequest request) {
        String status = request.getParameter("vnp_ResponseCode");
        if (status.equals("00")) {
            paymentService.payCallbackHandler(request);
            return new RedirectView("/payment-success");
        } else {
            return new RedirectView("/payment-failure");
        }
    }
}
