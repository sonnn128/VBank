// package com.nnson128.bankservice.configuration;

// import com.nnson128.bankservice.entity.LoanOffer;
// import com.nnson128.bankservice.entity.User;
// import com.nnson128.bankservice.entity.AccountBank;
// import com.nnson128.bankservice.entity.enum_.AccountName;
// import com.nnson128.bankservice.entity.enum_.Gender;
// import com.nnson128.bankservice.entity.enum_.Role;
// import com.nnson128.bankservice.repository.LoanOfferRepository;
// import com.nnson128.bankservice.repository.UserRepository;
// import com.nnson128.bankservice.repository.AccountRepository;
// import lombok.RequiredArgsConstructor;
// import lombok.extern.slf4j.Slf4j;
// import org.springframework.boot.CommandLineRunner;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Component;

// import java.math.BigDecimal;
// import java.util.Date;
// import java.util.List;

// @Component
// @RequiredArgsConstructor
// @Slf4j
// public class DataInit implements CommandLineRunner {

//     private final LoanOfferRepository loanOfferRepository;
//     private final UserRepository userRepository;
//     private final AccountRepository accountRepository;
//     private final PasswordEncoder passwordEncoder;

//     @Override
//     public void run(String... args) throws Exception {
//         // Check if data already exists
//         if (loanOfferRepository.count() > 0) {
//             log.info("📊 Data already initialized, skipping...");
//             return;
//         }

//         log.info("🚀 Initializing VBank data...");

//         // Initialize Loan Offers
//         initializeLoanOffers();
        
//         // Initialize Sample Users and Accounts
//         initializeSampleUsers();

//         log.info("✅ Data initialization completed!");
//     }

//     private void initializeLoanOffers() {
//         log.info("🏦 Creating loan offers...");

//         List<LoanOffer> loanOffers = List.of(
//             // Personal Loans (Vay ca nhan)
//             createLoanOffer("Vay Tieu Dung Ca Nhan", 
//                 "Goi vay tieu dung voi lai suat uu dai, khong can tai san dam bao", 
//                 12.5, 500000000, 36),
            
//             createLoanOffer("Vay Mua Nha", 
//                 "Goi vay mua nha voi lai suat canh tranh, thoi han linh hoat", 
//                 8.9, 2000000000, 240),
            
//             createLoanOffer("Vay Mua Xe", 
//                 "Goi vay mua xe o to, xe may voi thu tuc don gian", 
//                 10.2, 800000000, 60),
            
//             createLoanOffer("Vay Kinh Doanh", 
//                 "Goi vay ho tro kinh doanh, dau tu voi lai suat uu dai", 
//                 11.8, 1000000000, 60),

//             // Business Loans (Vay doanh nghiep)
//             createLoanOffer("Vay Doanh Nghiep Vua va Nho", 
//                 "Goi vay danh cho doanh nghiep vua va nho, ho tro von luu dong", 
//                 9.5, 5000000000L, 120),
            
//             createLoanOffer("Vay Dau Tu Thiet Bi", 
//                 "Goi vay dau tu may moc, thiet bi san xuat", 
//                 8.2, 3000000000L, 84),
            
//             createLoanOffer("Vay Bat Dong San", 
//                 "Goi vay dau tu bat dong san, xay dung", 
//                 7.8, 10000000000L, 300),

//             // Fast Loans (Vay nhanh)
//             createLoanOffer("Vay Nhanh 24h", 
//                 "Goi vay nhanh trong 24h, khong can tai san dam bao", 
//                 15.0, 50000000, 12),
            
//             createLoanOffer("Vay Tin Chap", 
//                 "Goi vay tin chap dua tren thu nhap, thu tuc nhanh gon", 
//                 13.5, 200000000, 24),
            
//             createLoanOffer("Vay The Chap", 
//                 "Goi vay the chap tai san, lai suat thap", 
//                 6.5, 5000000000L, 180),

//             // Special Offers (Uu dai dac biet)
//             createLoanOffer("Vay Sinh Vien", 
//                 "Goi vay dac biet danh cho sinh vien, lai suat uu dai", 
//                 8.0, 50000000, 48),
            
//             createLoanOffer("Vay Du Hoc", 
//                 "Goi vay du hoc voi lai suat canh tranh", 
//                 7.5, 2000000000, 120),
            
//             createLoanOffer("Vay Cai Thien Nha", 
//                 "Goi vay cai thien, sua chua nha o", 
//                 9.0, 1000000000, 84),

//             // Micro Loans (Vay vi mo)
//             createLoanOffer("Vay Vi Mo", 
//                 "Goi vay vi mo cho ho gia dinh co thu nhap thap", 
//                 18.0, 10000000, 12),
            
//             createLoanOffer("Vay Nong Nghiep", 
//                 "Goi vay ho tro nong nghiep, chan nuoi", 
//                 6.0, 200000000, 60),
            
//             createLoanOffer("Vay Khoi Nghiep", 
//                 "Goi vay khoi nghiep cho thanh nien", 
//                 10.0, 300000000, 36),

//             // Additional Popular Loans
//             createLoanOffer("Vay Mua Nha Dat", 
//                 "Goi vay mua nha dat voi lai suat uu dai", 
//                 7.2, 5000000000L, 180),
            
//             createLoanOffer("Vay Xe May", 
//                 "Goi vay mua xe may voi thu tuc don gian", 
//                 11.5, 50000000, 24),
            
//             createLoanOffer("Vay Hoc Phi", 
//                 "Goi vay hoc phi cho sinh vien va hoc sinh", 
//                 6.8, 100000000, 60),
            
//             createLoanOffer("Vay Tieu Dung Khong Lai Suat", 
//                 "Goi vay tieu dung khong lai suat trong 6 thang dau", 
//                 0.0, 30000000, 12)
//         );

//         loanOfferRepository.saveAll(loanOffers);
//         log.info("✅ Created {} loan offers", loanOffers.size());
//     }

//     private LoanOffer createLoanOffer(String name, String description, double interestRate, 
//                                     long maxAmount, int termMonths) {
//         LoanOffer offer = new LoanOffer();
//         offer.setName(name);
//         offer.setDescription(description);
//         offer.setInterestRate(BigDecimal.valueOf(interestRate));
//         offer.setMaxAmount(BigDecimal.valueOf(maxAmount));
//         offer.setTermMonths(termMonths);
//         offer.setIsActive(true);
//         return offer;
//     }

//     private void initializeSampleUsers() {
//         log.info("👥 Creating sample users and accounts...");

//         // Create sample users
//         User johnDoe = createUser("john_doe", "John", "Doe", "john.doe@email.com", 
//             "0123456789", "123 Main St, Ho Chi Minh City", Gender.MALE, Role.USER);
        
//         User janeSmith = createUser("jane_smith", "Jane", "Smith", "jane.smith@email.com", 
//             "0987654321", "456 Oak Ave, Hanoi", Gender.FEMALE, Role.USER);
        
//         User mikeWilson = createUser("mike_wilson", "Mike", "Wilson", "mike.wilson@email.com", 
//             "0555666777", "789 Pine St, Da Nang", Gender.MALE, Role.USER);
        
//         User sarahJones = createUser("sarah_jones", "Sarah", "Jones", "sarah.jones@email.com", 
//             "0333444555", "321 Elm St, Can Tho", Gender.FEMALE, Role.USER);
        
//         User admin = createUser("admin", "Admin", "User", "admin@vbank.com", 
//             "0000000000", "Admin Office, Ho Chi Minh City", Gender.MALE, Role.ADMIN);

//         // Save users
//         List<User> users = List.of(johnDoe, janeSmith, mikeWilson, sarahJones, admin);
//         userRepository.saveAll(users);

//         // Create sample accounts
//         createAccount(johnDoe, "1234567890", AccountName.VCB, 50000000);
//         createAccount(johnDoe, "1234567891", AccountName.VPB, 15000000);
//         createAccount(janeSmith, "2345678901", AccountName.VCB, 75000000);
//         createAccount(janeSmith, "2345678902", AccountName.VPB, 25000000);
//         createAccount(mikeWilson, "3456789012", AccountName.VCB, 30000000);
//         createAccount(mikeWilson, "3456789013", AccountName.VPB, 10000000);
//         createAccount(sarahJones, "4567890123", AccountName.VCB, 100000000);
//         createAccount(sarahJones, "4567890124", AccountName.VPB, 50000000);
//         createAccount(admin, "9999999999", AccountName.VCB, 1000000000);

//         log.info("✅ Created {} users with sample accounts", users.size());
//     }

//     private User createUser(String username, String firstName, String lastName, String email, 
//                           String phone, String address, Gender gender, Role role) {
//         User user = new User();
//         user.setUsername(username);
//         user.setPassword(passwordEncoder.encode("password123"));
//         user.setFirstName(firstName);
//         user.setLastName(lastName);
//         user.setEmail(email);
//         user.setPhone(phone);
//         user.setAddress(address);
//         user.setDob(new Date());
//         user.setGender(gender);
//         user.setRole(role);
//         user.setDisabled(false);
//         return user;
//     }

//     private void createAccount(User user, String accountNumber, AccountName accountType, long balance) {
//         AccountBank account = new AccountBank();
//         account.setUser(user);
//         account.setAccountNumber(accountNumber);
//         account.setAccountName(accountType);
//         account.setBalance(BigDecimal.valueOf(balance));
//         accountRepository.save(account);
//     }
// }
