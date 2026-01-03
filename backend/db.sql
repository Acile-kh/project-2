-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Dec 27, 2025 at 08:14 AM
-- Server version: 8.2.0
-- PHP Version: 7.4.33

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `tasty`
--

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
CREATE TABLE IF NOT EXISTS `categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `description` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `description`, `created_at`) VALUES
(1, 'Main Courses', 'Hearty main dishes', '2025-12-27 08:02:17'),
(2, 'Sides', 'Side dishes and appetizers', '2025-12-27 08:02:17'),
(3, 'Desserts', 'Sweet treats', '2025-12-27 08:02:17'),
(4, 'Beverages', 'Drinks and refreshments', '2025-12-27 08:02:17');

-- --------------------------------------------------------

--
-- Table structure for table `ingredients`
--

DROP TABLE IF EXISTS `ingredients`;
CREATE TABLE IF NOT EXISTS `ingredients` (
  `id` int NOT NULL AUTO_INCREMENT,
  `menu_item_id` int NOT NULL,
  `ingredient_name` varchar(100) NOT NULL,
  `is_allergen` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `menu_item_id` (`menu_item_id`)
) ENGINE=MyISAM AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `ingredients`
--

INSERT INTO `ingredients` (`id`, `menu_item_id`, `ingredient_name`, `is_allergen`, `created_at`) VALUES
(1, 1, 'Beef Patty', 0, '2025-12-27 08:02:17'),
(2, 1, 'Cheddar Cheese', 1, '2025-12-27 08:02:17'),
(3, 1, 'Lettuce', 0, '2025-12-27 08:02:17'),
(4, 1, 'Tomato', 0, '2025-12-27 08:02:17'),
(5, 1, 'Onion', 0, '2025-12-27 08:02:17'),
(6, 1, 'Burger Bun', 1, '2025-12-27 08:02:17'),
(7, 2, 'Pizza Dough', 1, '2025-12-27 08:02:17'),
(8, 2, 'Tomato Sauce', 0, '2025-12-27 08:02:17'),
(9, 2, 'Mozzarella Cheese', 1, '2025-12-27 08:02:17'),
(10, 2, 'Fresh Basil', 0, '2025-12-27 08:02:17'),
(11, 2, 'Olive Oil', 0, '2025-12-27 08:02:17'),
(12, 3, 'Romaine Lettuce', 0, '2025-12-27 08:02:17'),
(13, 3, 'Parmesan Cheese', 1, '2025-12-27 08:02:17'),
(14, 3, 'Caesar Dressing', 1, '2025-12-27 08:02:17'),
(15, 3, 'Croutons', 1, '2025-12-27 08:02:17'),
(16, 3, 'Black Pepper', 0, '2025-12-27 08:02:17'),
(17, 4, 'Potatoes', 0, '2025-12-27 08:02:17'),
(18, 4, 'Vegetable Oil', 0, '2025-12-27 08:02:17'),
(19, 4, 'Sea Salt', 0, '2025-12-27 08:02:17'),
(20, 5, 'Chocolate', 0, '2025-12-27 08:02:17'),
(21, 5, 'Flour', 1, '2025-12-27 08:02:17'),
(22, 5, 'Eggs', 1, '2025-12-27 08:02:17'),
(23, 5, 'Sugar', 0, '2025-12-27 08:02:17'),
(24, 5, 'Butter', 1, '2025-12-27 08:02:17'),
(25, 5, 'Cocoa Powder', 0, '2025-12-27 08:02:17'),
(26, 6, 'Fresh Lemons', 0, '2025-12-27 08:02:17'),
(27, 6, 'Water', 0, '2025-12-27 08:02:17'),
(28, 6, 'Sugar', 0, '2025-12-27 08:02:17'),
(29, 6, 'Ice', 0, '2025-12-27 08:02:17');

-- --------------------------------------------------------

--
-- Table structure for table `menu_items`
--

DROP TABLE IF EXISTS `menu_items`;
CREATE TABLE IF NOT EXISTS `menu_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `description` text,
  `price` decimal(10,2) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `category_id` int DEFAULT NULL,
  `is_available` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `category_id` (`category_id`)
) ENGINE=MyISAM AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `menu_items`
--

INSERT INTO `menu_items` (`id`, `name`, `description`, `price`, `image`, `category_id`, `is_available`, `created_at`, `updated_at`) VALUES
(1, 'Classic Burger', 'Juicy beef patty with melted cheese and fresh vegetables.', 8.99, '/images/burger.jpg', 1, 1, '2025-12-27 08:02:17', '2025-12-27 08:02:17'),
(2, 'Margherita Pizza', 'Thin crust pizza topped with tomato sauce, mozzarella & basil.', 10.50, '/images/pizza.jpg', 1, 1, '2025-12-27 08:02:17', '2025-12-27 08:02:17'),
(3, 'Caesar Salad', 'Crisp romaine lettuce, parmesan cheese & creamy Caesar dressing.', 6.75, '/images/salad.jpg', 1, 1, '2025-12-27 08:02:17', '2025-12-27 08:02:17'),
(4, 'French Fries', 'Golden crispy fries with a touch of sea salt.', 3.50, '/images/fries.jpg', 2, 1, '2025-12-27 08:02:17', '2025-12-27 08:02:17'),
(5, 'Chocolate Cake', 'Moist chocolate layers topped with rich ganache.', 5.25, '/images/cake.jpg', 3, 1, '2025-12-27 08:02:17', '2025-12-27 08:02:17'),
(6, 'Fresh Lemonade', 'Refreshing lemonade made with freshly squeezed lemons.', 2.99, '/images/lemonade.jpg', 4, 1, '2025-12-27 08:02:17', '2025-12-27 08:02:17');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `first_name` varchar(50) NOT NULL,
  `last_name` varchar(50) NOT NULL,
  `phone_number` varchar(20) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`),
  KEY `idx_email` (`email`),
  KEY `idx_username` (`username`)
) ENGINE=MyISAM AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `first_name`, `last_name`, `phone_number`, `password`, `created_at`, `updated_at`) VALUES
(1, 'Alice22', '12233253@students.liu.edu.lb', 'Alice', 'Kharroubi', '01233456', '$2b$10$m876jkKFlkbQUmVX8cPgTuoYF9oJXA7IIWAo5ph9YrD0zjuEOQzPq', '2025-12-19 13:21:41', '2025-12-19 13:21:41'),
(2, 'dsvdsdsvd', 'dsvds@gmail.com', 'dsvsd', 'vdsvdsv', '4334434', '$2b$10$lg6gLhJbn5/VaOvVVjHHBOsdsNUqLPSDCTLecr7XFS6XeSrYyvg92', '2025-12-27 08:05:27', '2025-12-27 08:05:27');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
