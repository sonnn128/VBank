-- MySQL dump 10.13  Distrib 8.0.43, for Linux (x86_64)
--
-- Host: localhost    Database: vbank
-- ------------------------------------------------------
-- Server version	8.0.43

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `accounts`
--

DROP TABLE IF EXISTS `accounts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `accounts` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `account_type` enum('BID','MBB','VCB','VPB') NOT NULL,
  `account_number` varchar(20) NOT NULL,
  `balance` decimal(15,2) NOT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `user_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK6kplolsdtr3slnvx97xsy2kc8` (`account_number`),
  KEY `FKnjuop33mo69pd79ctplkck40n` (`user_id`),
  CONSTRAINT `FKnjuop33mo69pd79ctplkck40n` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `accounts`
--

LOCK TABLES `accounts` WRITE;
/*!40000 ALTER TABLE `accounts` DISABLE KEYS */;
INSERT INTO `accounts` VALUES (1,'VCB','1234567890',50000000.00,'2025-10-06 18:16:53.196302','2025-10-06 18:16:53.196302',1),(2,'VPB','1234567891',15000000.00,'2025-10-06 18:16:53.208860','2025-10-06 18:16:53.208860',1),(3,'VCB','2345678901',75000000.00,'2025-10-06 18:16:53.221379','2025-10-06 18:16:53.221379',2),(4,'VPB','2345678902',25000000.00,'2025-10-06 18:16:53.231610','2025-10-06 18:16:53.231610',2),(5,'VCB','3456789012',30000000.00,'2025-10-06 18:16:53.240247','2025-10-06 18:16:53.240247',3),(6,'VPB','3456789013',10000000.00,'2025-10-06 18:16:53.250563','2025-10-06 18:16:53.250563',3),(7,'VCB','4567890123',100000000.00,'2025-10-06 18:16:53.260386','2025-10-06 18:16:53.260386',4),(8,'VPB','4567890124',50000000.00,'2025-10-06 18:16:53.268877','2025-10-06 18:16:53.268877',4),(9,'VCB','9999999999',1000000000.00,'2025-10-06 18:16:53.281146','2025-10-06 18:16:53.281146',5),(10,'MBB','7465687141',449495000.00,'2025-10-06 18:17:36.873324','2025-10-06 18:18:25.790266',6),(11,'VCB','7469573177',50505000.00,'2025-10-06 18:18:15.733356','2025-10-06 18:18:25.776582',7);
/*!40000 ALTER TABLE `accounts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fast_loan`
--

DROP TABLE IF EXISTS `fast_loan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fast_loan` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `duration` varchar(255) DEFAULT NULL,
  `interest_and_other` decimal(38,2) DEFAULT NULL,
  `loan_amount` decimal(38,2) DEFAULT NULL,
  `pay_monthly` decimal(38,2) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fast_loan`
--

LOCK TABLES `fast_loan` WRITE;
/*!40000 ALTER TABLE `fast_loan` DISABLE KEYS */;
/*!40000 ALTER TABLE `fast_loan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `invalidated_token`
--

DROP TABLE IF EXISTS `invalidated_token`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `invalidated_token` (
  `id` varchar(255) NOT NULL,
  `expiry_date` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `invalidated_token`
--

LOCK TABLES `invalidated_token` WRITE;
/*!40000 ALTER TABLE `invalidated_token` DISABLE KEYS */;
INSERT INTO `invalidated_token` VALUES ('10d63edc-d5ed-43d3-b217-9d8cb8d37630','2025-10-06 19:06:46.000000'),('c96ac161-7dcd-449e-a3ae-18b6f61048f7','2025-10-06 19:04:24.000000');
/*!40000 ALTER TABLE `invalidated_token` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `loan`
--

DROP TABLE IF EXISTS `loan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `loan` (
  `loan_id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `loan_amount` decimal(15,2) NOT NULL,
  `remaining_amount` decimal(15,2) NOT NULL,
  `status` varchar(255) DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `offer_id` bigint DEFAULT NULL,
  PRIMARY KEY (`loan_id`),
  KEY `FKl1d75q8wru3nbgm29kkf2smsb` (`offer_id`),
  CONSTRAINT `FKl1d75q8wru3nbgm29kkf2smsb` FOREIGN KEY (`offer_id`) REFERENCES `loan_offers` (`offer_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `loan`
--

LOCK TABLES `loan` WRITE;
/*!40000 ALTER TABLE `loan` DISABLE KEYS */;
INSERT INTO `loan` VALUES (1,'2025-10-06 18:17:41.313537',500000000.00,500000000.00,'PENDING','2025-10-06 18:17:41.313537',1);
/*!40000 ALTER TABLE `loan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `loan_detail`
--

DROP TABLE IF EXISTS `loan_detail`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `loan_detail` (
  `detail_id` bigint NOT NULL AUTO_INCREMENT,
  `payment_amount` decimal(38,2) DEFAULT NULL,
  `payment_amount_paid` decimal(38,2) DEFAULT NULL,
  `payment_date` date DEFAULT NULL,
  `payment_status` varchar(255) DEFAULT NULL,
  `loan_id` bigint DEFAULT NULL,
  PRIMARY KEY (`detail_id`),
  KEY `FKll3w58h7nw56uophjr72ks5e7` (`loan_id`),
  CONSTRAINT `FKll3w58h7nw56uophjr72ks5e7` FOREIGN KEY (`loan_id`) REFERENCES `loan` (`loan_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `loan_detail`
--

LOCK TABLES `loan_detail` WRITE;
/*!40000 ALTER TABLE `loan_detail` DISABLE KEYS */;
/*!40000 ALTER TABLE `loan_detail` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `loan_offers`
--

DROP TABLE IF EXISTS `loan_offers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `loan_offers` (
  `offer_id` bigint NOT NULL AUTO_INCREMENT,
  `description` varchar(255) DEFAULT NULL,
  `interest_rate` decimal(38,2) DEFAULT NULL,
  `is_active` bit(1) DEFAULT NULL,
  `max_amount` decimal(38,2) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `term_months` int DEFAULT NULL,
  PRIMARY KEY (`offer_id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `loan_offers`
--

LOCK TABLES `loan_offers` WRITE;
/*!40000 ALTER TABLE `loan_offers` DISABLE KEYS */;
INSERT INTO `loan_offers` VALUES (1,'Goi vay tieu dung voi lai suat uu dai, khong can tai san dam bao',12.50,_binary '',500000000.00,'Vay Tieu Dung Ca Nhan',36),(2,'Goi vay mua nha voi lai suat canh tranh, thoi han linh hoat',8.90,_binary '',2000000000.00,'Vay Mua Nha',240),(3,'Goi vay mua xe o to, xe may voi thu tuc don gian',10.20,_binary '',800000000.00,'Vay Mua Xe',60),(4,'Goi vay ho tro kinh doanh, dau tu voi lai suat uu dai',11.80,_binary '',1000000000.00,'Vay Kinh Doanh',60),(5,'Goi vay danh cho doanh nghiep vua va nho, ho tro von luu dong',9.50,_binary '',5000000000.00,'Vay Doanh Nghiep Vua va Nho',120),(6,'Goi vay dau tu may moc, thiet bi san xuat',8.20,_binary '',3000000000.00,'Vay Dau Tu Thiet Bi',84),(7,'Goi vay dau tu bat dong san, xay dung',7.80,_binary '',10000000000.00,'Vay Bat Dong San',300),(8,'Goi vay nhanh trong 24h, khong can tai san dam bao',15.00,_binary '',50000000.00,'Vay Nhanh 24h',12),(9,'Goi vay tin chap dua tren thu nhap, thu tuc nhanh gon',13.50,_binary '',200000000.00,'Vay Tin Chap',24),(10,'Goi vay the chap tai san, lai suat thap',6.50,_binary '',5000000000.00,'Vay The Chap',180),(11,'Goi vay dac biet danh cho sinh vien, lai suat uu dai',8.00,_binary '',50000000.00,'Vay Sinh Vien',48),(12,'Goi vay du hoc voi lai suat canh tranh',7.50,_binary '',2000000000.00,'Vay Du Hoc',120),(13,'Goi vay cai thien, sua chua nha o',9.00,_binary '',1000000000.00,'Vay Cai Thien Nha',84),(14,'Goi vay vi mo cho ho gia dinh co thu nhap thap',18.00,_binary '',10000000.00,'Vay Vi Mo',12),(15,'Goi vay ho tro nong nghiep, chan nuoi',6.00,_binary '',200000000.00,'Vay Nong Nghiep',60),(16,'Goi vay khoi nghiep cho thanh nien',10.00,_binary '',300000000.00,'Vay Khoi Nghiep',36),(17,'Goi vay mua nha dat voi lai suat uu dai',7.20,_binary '',5000000000.00,'Vay Mua Nha Dat',180),(18,'Goi vay mua xe may voi thu tuc don gian',11.50,_binary '',50000000.00,'Vay Xe May',24),(19,'Goi vay hoc phi cho sinh vien va hoc sinh',6.80,_binary '',100000000.00,'Vay Hoc Phi',60),(20,'Goi vay tieu dung khong lai suat trong 6 thang dau',0.00,_binary '',30000000.00,'Vay Tieu Dung Khong Lai Suat',12);
/*!40000 ALTER TABLE `loan_offers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `transaction_details`
--

DROP TABLE IF EXISTS `transaction_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `transaction_details` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `amount` decimal(38,2) DEFAULT NULL,
  `bank_number` varchar(255) DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `from_account` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `to_account` varchar(255) DEFAULT NULL,
  `transaction_date` date DEFAULT NULL,
  `transaction_type` varchar(255) DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `transaction_details`
--

LOCK TABLES `transaction_details` WRITE;
/*!40000 ALTER TABLE `transaction_details` DISABLE KEYS */;
INSERT INTO `transaction_details` VALUES (1,-50505000.00,'7465687141','2025-10-06 18:18:25.800432','noi dun','7465687141','COMPLETED','7469573177','2025-10-07','TRANSFER',6),(2,50505000.00,'7469573177','2025-10-06 18:18:25.813798','noi dun','7465687141','COMPLETED','7469573177','2025-10-07','TRANSFER',7);
/*!40000 ALTER TABLE `transaction_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `address` longtext,
  `created_at` datetime(6) DEFAULT NULL,
  `dob` datetime(6) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `first_name` varchar(255) DEFAULT NULL,
  `gender` enum('FEMALE','MALE','OTHER') DEFAULT NULL,
  `is_disabled` bit(1) NOT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `role` enum('ADMIN','USER') DEFAULT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `fast_loan_id` bigint DEFAULT NULL,
  `loan_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKod02j0507ljnr6se6tdxlmrhx` (`fast_loan_id`),
  KEY `FK2hcepqy0ujv8vcbv383x2rtga` (`loan_id`),
  CONSTRAINT `FK2hcepqy0ujv8vcbv383x2rtga` FOREIGN KEY (`loan_id`) REFERENCES `loan` (`loan_id`),
  CONSTRAINT `FKel7ajhy2noodc6iewcidmo2gd` FOREIGN KEY (`fast_loan_id`) REFERENCES `fast_loan` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'123 Main St, Ho Chi Minh City','2025-10-06 18:16:53.168446','2025-10-06 18:16:52.925000','john.doe@email.com','John','MALE',_binary '\0','Doe','$2a$10$XomsSbfobWs6Gp/SrFS1ouJcgSHTFwd3N.V1YVOUH25.gMZGfjp6O','0123456789','USER','2025-10-06 18:16:53.168446','john_doe',NULL,NULL),(2,'456 Oak Ave, Hanoi','2025-10-06 18:16:53.173937','2025-10-06 18:16:52.986000','jane.smith@email.com','Jane','FEMALE',_binary '\0','Smith','$2a$10$jF1u.p6ISINPddgBKxwlXeukWtTqM7Vlyobpoi2uANDGZ79Hysrua','0987654321','USER','2025-10-06 18:16:53.173937','jane_smith',NULL,NULL),(3,'789 Pine St, Da Nang','2025-10-06 18:16:53.176587','2025-10-06 18:16:53.045000','mike.wilson@email.com','Mike','MALE',_binary '\0','Wilson','$2a$10$gtSMyYh7KDbPnaGfNR6hDOBW23QUfZm.L2PPTagE/0WlZpIyp2zyu','0555666777','USER','2025-10-06 18:16:53.176587','mike_wilson',NULL,NULL),(4,'321 Elm St, Can Tho','2025-10-06 18:16:53.179857','2025-10-06 18:16:53.103000','sarah.jones@email.com','Sarah','FEMALE',_binary '\0','Jones','$2a$10$ZRrJ7SwT8ScGnP38FGHeP.uavTLcwn5CVtCgDLaJU0w2utY793.Ti','0333444555','USER','2025-10-06 18:16:53.179857','sarah_jones',NULL,NULL),(5,'Admin Office, Ho Chi Minh City','2025-10-06 18:16:53.185140','2025-10-06 18:16:53.164000','admin@vbank.com','Admin','MALE',_binary '\0','User','$2a$10$blcejU2dfRa2277LHe9ODe1iMskPRVrrN7gZ19LvV5lBjtwLxoKRe','0000000000','ADMIN','2025-10-06 18:16:53.185140','admin',NULL,NULL),(6,NULL,'2025-10-06 18:17:18.167183',NULL,'nnson128@gmail.com','nnson128',NULL,_binary '\0',NULL,'$2a$10$ajg.mW4RSb3Inqiyyg1RYO5vmlrTp0sMYuE2pACUI/izDsU59ZpgW',NULL,'USER','2025-10-06 18:17:41.334223','nnson128',NULL,1),(7,NULL,'2025-10-06 18:18:08.369794',NULL,'nnson1281@gmail.com','nnson1281',NULL,_binary '\0',NULL,'$2a$10$T10nBvOiinsHFfI4b.0v9.Vz7vat0e3QevschBvpPq425X4tFrira',NULL,'USER','2025-10-06 18:18:08.369794','nnson1281',NULL,NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-10-06 18:19:32
