/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.20-13.0.2-MariaDB, for Linux (x86_64)
--
-- Host: localhost    Database: psikotes_mono
-- ------------------------------------------------------
-- Server version	13.0.2-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `answerchoices`
--

DROP TABLE IF EXISTS `answerchoices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `answerchoices` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `takerId` int(11) NOT NULL,
  `questionChoiceId` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_answerChoiceUser` (`takerId`),
  KEY `FK_ACQC` (`questionChoiceId`),
  CONSTRAINT `FK_ACQC` FOREIGN KEY (`questionChoiceId`) REFERENCES `questionchoices` (`id`) ON DELETE CASCADE,
  CONSTRAINT `FK_answerChoiceUser` FOREIGN KEY (`takerId`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=754 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `answerchoices`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `answerchoices` WRITE;
/*!40000 ALTER TABLE `answerchoices` DISABLE KEYS */;
INSERT INTO `answerchoices` VALUES
(169,4,5),
(170,4,10),
(171,4,15),
(172,4,21),
(173,4,27),
(174,4,33),
(175,4,39),
(176,4,45),
(177,4,51),
(178,4,57),
(179,4,63),
(180,4,69),
(181,4,75),
(182,4,81),
(183,4,87),
(184,4,93),
(185,4,179),
(186,4,185),
(187,4,191),
(188,4,197),
(189,4,203),
(190,4,209),
(191,4,215),
(192,4,221),
(193,4,227),
(194,4,233),
(195,4,239),
(196,4,245),
(197,4,251),
(198,4,257),
(199,4,263),
(200,4,269),
(201,4,274),
(202,4,279),
(203,4,284),
(204,4,289),
(205,4,294),
(206,4,299),
(207,4,304),
(208,4,309),
(209,4,314),
(210,4,319),
(211,4,324),
(212,4,329),
(213,4,334),
(214,4,97),
(215,4,98),
(216,4,102),
(217,4,103),
(218,4,107),
(219,4,108),
(220,4,112),
(221,4,113),
(222,4,117),
(223,4,118),
(224,4,122),
(225,4,123),
(226,4,127),
(227,4,128),
(228,4,132),
(229,4,133),
(230,4,137),
(231,4,138),
(232,4,142),
(233,4,143),
(234,4,147),
(235,4,148),
(236,4,152),
(237,4,153),
(238,4,157),
(239,4,158),
(240,4,162),
(241,4,163),
(242,4,167),
(243,4,168),
(244,4,172),
(245,4,173),
(246,4,336),
(247,4,338),
(248,4,340),
(249,4,342),
(250,4,344),
(251,4,346),
(252,4,348),
(253,4,350),
(254,4,352),
(255,4,354),
(256,4,356),
(257,4,358),
(258,4,360),
(259,4,362),
(260,4,364),
(261,4,366),
(262,4,368),
(263,4,370),
(264,4,372),
(265,4,374),
(266,4,376),
(267,4,378),
(268,4,380),
(269,4,382),
(270,4,384),
(271,4,386),
(272,4,388),
(273,4,390),
(274,4,392),
(275,4,394),
(276,4,396),
(277,4,398),
(278,4,400),
(279,4,402),
(280,4,404),
(281,4,406),
(282,4,408),
(283,4,410),
(284,4,412),
(285,4,414),
(286,4,416),
(287,4,418),
(288,4,420),
(289,4,422),
(290,4,424),
(291,4,426),
(292,4,428),
(293,4,430),
(294,4,432),
(295,4,434),
(296,4,436),
(297,4,438),
(298,4,440),
(299,4,442),
(300,4,444),
(301,4,446),
(302,4,448),
(303,4,450),
(304,4,452),
(305,4,454),
(306,4,456),
(307,4,458),
(308,4,460),
(309,4,462),
(310,4,464),
(311,4,466),
(312,4,468),
(313,4,470),
(314,4,472),
(315,4,474),
(316,4,476),
(317,4,478),
(318,4,480),
(319,4,482),
(320,4,484),
(321,4,486),
(322,4,488),
(323,4,490),
(324,4,492),
(325,4,494),
(326,4,496),
(327,4,336),
(328,4,338),
(329,4,340),
(330,4,342),
(331,4,344),
(332,4,346),
(333,4,348),
(334,4,350),
(335,4,352),
(336,4,354),
(337,4,356),
(338,4,358),
(339,4,360),
(340,4,362),
(341,4,364),
(342,4,366),
(343,4,368),
(344,4,370),
(345,4,372),
(346,4,374),
(347,4,376),
(348,4,378),
(349,4,380),
(350,4,382),
(351,4,384),
(352,4,386),
(353,4,388),
(354,4,390),
(355,4,392),
(356,4,394),
(357,4,396),
(358,4,398),
(359,4,400),
(360,4,402),
(361,4,404),
(362,4,406),
(363,4,408),
(364,4,410),
(365,4,412),
(366,4,414),
(367,4,416),
(368,4,418),
(369,4,420),
(370,4,422),
(371,4,424),
(372,4,426),
(373,4,428),
(374,4,430),
(375,4,432),
(376,4,434),
(377,4,436),
(378,4,438),
(379,4,440),
(380,4,442),
(381,4,444),
(382,4,446),
(383,4,448),
(384,4,450),
(385,4,452),
(386,4,454),
(387,4,456),
(388,4,458),
(389,4,460),
(390,4,462),
(391,4,464),
(392,4,466),
(393,4,468),
(394,4,470),
(395,4,472),
(396,4,474),
(397,4,476),
(398,4,478),
(399,4,480),
(400,4,482),
(401,4,484),
(402,4,486),
(403,4,488),
(404,4,490),
(405,4,492),
(406,4,494),
(407,4,496),
(408,4,498),
(409,4,500),
(410,4,502),
(411,4,504),
(412,4,506),
(413,4,508),
(414,4,510),
(415,4,512),
(416,4,514),
(417,4,516),
(586,7,5),
(587,7,10),
(588,7,15),
(589,7,21),
(590,7,27),
(591,7,33),
(592,7,39),
(593,7,45),
(594,7,51),
(595,7,57),
(596,7,63),
(597,7,69),
(598,7,75),
(599,7,81),
(600,7,87),
(601,7,93),
(602,7,179),
(603,7,185),
(604,7,191),
(605,7,197),
(606,7,203),
(607,7,209),
(608,7,215),
(609,7,221),
(610,7,227),
(611,7,233),
(612,7,239),
(613,7,245),
(614,7,251),
(615,7,257),
(616,7,263),
(617,7,269),
(618,7,274),
(619,7,279),
(620,7,284),
(621,7,289),
(622,7,294),
(623,7,299),
(624,7,304),
(625,7,309),
(626,7,314),
(627,7,319),
(628,7,324),
(629,7,329),
(630,7,334),
(631,7,98),
(632,7,97),
(633,7,103),
(634,7,102),
(635,7,108),
(636,7,107),
(637,7,113),
(638,7,112),
(639,7,118),
(640,7,117),
(641,7,123),
(642,7,122),
(643,7,128),
(644,7,127),
(645,7,133),
(646,7,132),
(647,7,138),
(648,7,137),
(649,7,143),
(650,7,142),
(651,7,148),
(652,7,147),
(653,7,153),
(654,7,152),
(655,7,158),
(656,7,157),
(657,7,163),
(658,7,162),
(659,7,168),
(660,7,167),
(661,7,173),
(662,7,172),
(663,7,336),
(664,7,338),
(665,7,340),
(666,7,342),
(667,7,344),
(668,7,346),
(669,7,348),
(670,7,350),
(671,7,352),
(672,7,354),
(673,7,356),
(674,7,358),
(675,7,360),
(676,7,362),
(677,7,364),
(678,7,366),
(679,7,368),
(680,7,370),
(681,7,372),
(682,7,374),
(683,7,376),
(684,7,378),
(685,7,380),
(686,7,382),
(687,7,384),
(688,7,386),
(689,7,388),
(690,7,390),
(691,7,392),
(692,7,394),
(693,7,396),
(694,7,398),
(695,7,400),
(696,7,402),
(697,7,404),
(698,7,406),
(699,7,408),
(700,7,410),
(701,7,412),
(702,7,414),
(703,7,416),
(704,7,418),
(705,7,420),
(706,7,422),
(707,7,424),
(708,7,426),
(709,7,428),
(710,7,430),
(711,7,432),
(712,7,434),
(713,7,436),
(714,7,438),
(715,7,440),
(716,7,442),
(717,7,444),
(718,7,446),
(719,7,448),
(720,7,450),
(721,7,452),
(722,7,454),
(723,7,456),
(724,7,458),
(725,7,460),
(726,7,462),
(727,7,464),
(728,7,466),
(729,7,468),
(730,7,470),
(731,7,472),
(732,7,474),
(733,7,476),
(734,7,478),
(735,7,480),
(736,7,482),
(737,7,484),
(738,7,486),
(739,7,488),
(740,7,490),
(741,7,492),
(742,7,494),
(743,7,496),
(744,7,498),
(745,7,500),
(746,7,502),
(747,7,504),
(748,7,506),
(749,7,508),
(750,7,510),
(751,7,512),
(752,7,514),
(753,7,516);
/*!40000 ALTER TABLE `answerchoices` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `answers`
--

DROP TABLE IF EXISTS `answers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `answers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `takerId` int(11) NOT NULL,
  `answerText` varchar(255) DEFAULT NULL,
  `questionId` uuid NOT NULL,
  `created_at` timestamp(6) NOT NULL DEFAULT current_timestamp(6),
  PRIMARY KEY (`id`),
  KEY `FK_answerUser` (`takerId`),
  KEY `FK_answerQuestions` (`questionId`),
  CONSTRAINT `FK_answerQuestions` FOREIGN KEY (`questionId`) REFERENCES `questions` (`id`) ON DELETE CASCADE,
  CONSTRAINT `FK_answerUser` FOREIGN KEY (`takerId`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `answers`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `answers` WRITE;
/*!40000 ALTER TABLE `answers` DISABLE KEYS */;
/*!40000 ALTER TABLE `answers` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `clientpersada`
--

DROP TABLE IF EXISTS `clientpersada`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `clientpersada` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `clientName` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `clientpersada`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `clientpersada` WRITE;
/*!40000 ALTER TABLE `clientpersada` DISABLE KEYS */;
INSERT INTO `clientpersada` VALUES
(1,'Microsoft');
/*!40000 ALTER TABLE `clientpersada` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `kostickresults`
--

DROP TABLE IF EXISTS `kostickresults`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `kostickresults` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `userId` int(11) DEFAULT NULL,
  `G` int(11) DEFAULT NULL,
  `L` int(11) DEFAULT NULL,
  `I` int(11) DEFAULT NULL,
  `T` int(11) DEFAULT NULL,
  `V` int(11) DEFAULT NULL,
  `S` int(11) DEFAULT NULL,
  `R` int(11) DEFAULT NULL,
  `D` int(11) DEFAULT NULL,
  `C` int(11) DEFAULT NULL,
  `E` int(11) DEFAULT NULL,
  `N` int(11) DEFAULT NULL,
  `A` int(11) DEFAULT NULL,
  `P` int(11) DEFAULT NULL,
  `X` int(11) DEFAULT NULL,
  `B` int(11) DEFAULT NULL,
  `O` int(11) DEFAULT NULL,
  `Z` int(11) DEFAULT NULL,
  `K` int(11) DEFAULT NULL,
  `F` int(11) DEFAULT NULL,
  `W` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_papiKResultUser` (`userId`),
  CONSTRAINT `FK_papiKResultUser` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kostickresults`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `kostickresults` WRITE;
/*!40000 ALTER TABLE `kostickresults` DISABLE KEYS */;
INSERT INTO `kostickresults` VALUES
(3,4,0,1,0,1,2,3,4,5,6,7,8,7,0,6,5,4,3,2,1,0),
(5,7,0,1,0,1,2,3,4,5,6,7,8,7,0,6,5,4,3,2,1,0);
/*!40000 ALTER TABLE `kostickresults` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `executed_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES
(1,'001_create_client_table.sql','2026-11-19 03:09:03'),
(2,'002_create_positionrules_table.sql','2026-11-19 03:09:03'),
(3,'003_create_users_table.sql','2026-11-19 03:09:03'),
(4,'004_create_surveys.sql','2026-11-19 03:09:03'),
(5,'005_create_sections_table.sql','2026-11-19 03:09:03'),
(6,'006_create_questions_table.sql','2026-11-19 03:09:03'),
(7,'007_create_questionchoices_table.sql','2026-11-19 03:09:03'),
(8,'008_create_answers_table.sql','2026-11-19 03:09:03'),
(9,'009_create_answerchoices.sql','2026-11-19 03:09:03'),
(10,'010_create_results_table.sql','2026-11-19 03:09:03'),
(11,'011_create_reviews_table.sql','2026-11-19 03:09:03'),
(12,'012_create_kostickresults_table.sql','2026-11-19 03:09:03'),
(13,'013_create_positionCond_table.sql','2026-11-19 03:09:03'),
(14,'014_create_otpCodes_table.sql','2026-11-19 03:09:03'),
(15,'015_insert_users.sql','2026-11-19 03:09:03'),
(16,'016_create_quiz_modul.sql','2026-11-19 03:09:03');
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `modulInfo`
--

DROP TABLE IF EXISTS `modulInfo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `modulInfo` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `tujuanAssessment` longtext DEFAULT NULL,
  `elemOfMeasurement` longtext DEFAULT NULL,
  `measuredCapabilities` longtext DEFAULT NULL,
  `waktuPengerjaan` int(11) DEFAULT NULL,
  `jumlahSoal` int(11) DEFAULT NULL,
  `quizId` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_modulQuiz` (`quizId`),
  CONSTRAINT `FK_modulQuiz` FOREIGN KEY (`quizId`) REFERENCES `surveys` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `modulInfo`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `modulInfo` WRITE;
/*!40000 ALTER TABLE `modulInfo` DISABLE KEYS */;
INSERT INTO `modulInfo` VALUES
(1,'Cognitive Ability Test','  Tes ini akan terdiri dari 4 bagian. Sebelum setiap bagian dimulai, akan ada petunjuk dan contoh untuk mengerjakannya. Setiap bagian akan memiliki batas waktu yang berbeda-beda. Waktu tidak akan diinformasikan. Untuk itu, bekerjalah secara cepat dan tepat dan pastikan memulai tes setelah memahami petunjuk dan contoh mengerjakannya.','Cognitive Ability bertujuan untuk mengukur kecerdasan umum dan kemampuan Cognitive','1. Kemampuan berpikir abstrak 2. Penalaran logis nonverbal 3. Pola, bentuk, dan hubungan visual',NULL,40,50,1),
(2,'Personality test','Pada test ini akan terdiri dari 90 pasang pernyataan. Pernyataan tersebut berisi tentang sikap dalam situasi kerja.  Tidak ada jawaban yang benar ataupun jawaban yang salah dalam tes ini. Silahkan menjawab setiap pernyataan yang ada secara “SPONTAN” dan “SECEPAT MUNGKIN”. SEMUA PERTANYAAN WAJIB DIJAWAB','Test ini bertujuan untuk menentukan tipe kepribadian anda.','1. Kemampuan berpikir abstrak 2. Penalaran logis nonverbal 3. Pola, bentuk, dan hubungan visual',NULL,40,90,2);
/*!40000 ALTER TABLE `modulInfo` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `otpCodes`
--

DROP TABLE IF EXISTS `otpCodes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `otpCodes` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `otpCode` varchar(6) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `expires_at` timestamp NULL DEFAULT NULL,
  `is_verified` tinyint(1) DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_email` (`email`),
  KEY `idx_expires` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `otpCodes`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `otpCodes` WRITE;
/*!40000 ALTER TABLE `otpCodes` DISABLE KEYS */;
/*!40000 ALTER TABLE `otpCodes` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `positionconditions`
--

DROP TABLE IF EXISTS `positionconditions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `positionconditions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `positionId` int(11) DEFAULT NULL,
  `DS1` varchar(255) DEFAULT NULL,
  `DS2` varchar(255) DEFAULT NULL,
  `DI1` varchar(255) DEFAULT NULL,
  `DI2` varchar(255) DEFAULT NULL,
  `TD1` varchar(255) DEFAULT NULL,
  `TD2` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_pcP` (`positionId`),
  CONSTRAINT `FK_pcP` FOREIGN KEY (`positionId`) REFERENCES `positionrules` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `positionconditions`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `positionconditions` WRITE;
/*!40000 ALTER TABLE `positionconditions` DISABLE KEYS */;
INSERT INTO `positionconditions` VALUES
(1,1,'kecerdasanUmum >= KUStandard and dayaTangkap >= DTStandard ','unmetStandards <= 2 ','kecerdasanUmum < (KUStandard - 2) or dayaTangkap < (DTStandard - 2)','unmetStandards >= 3 and unmetStandards <= 5 ','kecerdasanUmum == 1 or dayaTangkap == 1','unmetStandards > 5'),
(2,2,'kecerdasanUmum == 2','kecerdasanUmum == 2','kecerdasanUmum > 10','kecerdasanUmum > 10','kecerdasanUmum > 10','kecerdasanUmum > 10'),
(3,3,'G > 2','L <= 2 ','I > 1 and T > 1','V <= 5 ','K < 3 or dayaTangkap < 3','unmetStandards > 5');
/*!40000 ALTER TABLE `positionconditions` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `positionrules`
--

DROP TABLE IF EXISTS `positionrules`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `positionrules` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `positionName` varchar(255) DEFAULT NULL,
  `positionDesc` text DEFAULT NULL,
  `positionRole` enum('Leader','Staff','Other') DEFAULT NULL,
  `KUStandard` int(11) DEFAULT NULL,
  `DTStandard` int(11) DEFAULT NULL,
  `GStandard` int(11) DEFAULT NULL,
  `LStandard` int(11) DEFAULT NULL,
  `IStandard` int(11) DEFAULT NULL,
  `TStandard` int(11) DEFAULT NULL,
  `VStandard` int(11) DEFAULT NULL,
  `SStandard` int(11) DEFAULT NULL,
  `RStandard` int(11) DEFAULT NULL,
  `DStandard` int(11) DEFAULT NULL,
  `CStandard` int(11) DEFAULT NULL,
  `EStandard` int(11) DEFAULT NULL,
  `NStandard` int(11) DEFAULT NULL,
  `AStandard` int(11) DEFAULT NULL,
  `PStandard` int(11) DEFAULT NULL,
  `XStandard` int(11) DEFAULT NULL,
  `BStandard` int(11) DEFAULT NULL,
  `OStandard` int(11) DEFAULT NULL,
  `ZStandard` int(11) DEFAULT NULL,
  `KStandard` int(11) DEFAULT NULL,
  `FStandard` int(11) DEFAULT NULL,
  `WStandard` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `positionrules`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `positionrules` WRITE;
/*!40000 ALTER TABLE `positionrules` DISABLE KEYS */;
INSERT INTO `positionrules` VALUES
(1,'Staff','Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.','Staff',2,3,2,5,1,3,3,2,3,3,4,3,2,3,1,1,2,3,3,3,3,3),
(2,'JIMMY','Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.','Leader',3,1,1,3,4,2,4,1,2,4,2,3,4,3,3,4,6,3,2,4,4,5),
(3,'Leader','Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.','Leader',2,3,3,4,1,6,2,4,3,8,8,4,2,3,5,3,1,1,2,3,4,5);
/*!40000 ALTER TABLE `positionrules` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `questionchoices`
--

DROP TABLE IF EXISTS `questionchoices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `questionchoices` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `choiceText` varchar(255) DEFAULT NULL,
  `questionId` uuid DEFAULT NULL,
  `status` int(11) DEFAULT NULL,
  `imagePath` longtext DEFAULT NULL,
  `created_at` timestamp(6) NOT NULL DEFAULT current_timestamp(6),
  PRIMARY KEY (`id`),
  KEY `questionId` (`questionId`),
  CONSTRAINT `1` FOREIGN KEY (`questionId`) REFERENCES `questions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=851 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `questionchoices`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `questionchoices` WRITE;
/*!40000 ALTER TABLE `questionchoices` DISABLE KEYS */;
INSERT INTO `questionchoices` VALUES
(1,'','ef24bbf3-de04-422f-9396-bbbe692bebde',0,'http://localhost:3005/uploads/soal-CIFT/1-page/o1.png','2026-11-19 03:49:42.304981'),
(2,'','ef24bbf3-de04-422f-9396-bbbe692bebde',0,'http://localhost:3005/uploads/soal-CIFT/1-page/o2.png','2026-11-19 03:49:42.306624'),
(3,'','ef24bbf3-de04-422f-9396-bbbe692bebde',0,'http://localhost:3005/uploads/soal-CIFT/1-page/o3.png','2026-11-19 03:49:42.308089'),
(4,'','ef24bbf3-de04-422f-9396-bbbe692bebde',0,'http://localhost:3005/uploads/soal-CIFT/1-page/o4.png','2026-11-19 03:49:42.310677'),
(5,'','ef24bbf3-de04-422f-9396-bbbe692bebde',0,'http://localhost:3005/uploads/soal-CIFT/1-page/o5.png','2026-11-19 03:49:42.312084'),
(6,'','9d561d4e-78c1-4c28-89b6-404722a4c324',0,'http://localhost:3005/uploads/soal-CIFT/1-page/a1.png','2026-11-19 03:49:42.314928'),
(7,'','9d561d4e-78c1-4c28-89b6-404722a4c324',0,'http://localhost:3005/uploads/soal-CIFT/1-page/b1.png','2026-11-19 03:49:42.316400'),
(8,'','9d561d4e-78c1-4c28-89b6-404722a4c324',0,'http://localhost:3005/uploads/soal-CIFT/1-page/c1.png','2026-11-19 03:49:42.317723'),
(9,'','9d561d4e-78c1-4c28-89b6-404722a4c324',0,'http://localhost:3005/uploads/soal-CIFT/1-page/d1.png','2026-11-19 03:49:42.319115'),
(10,'','9d561d4e-78c1-4c28-89b6-404722a4c324',0,'http://localhost:3005/uploads/soal-CIFT/1-page/e1.png','2026-11-19 03:49:42.320674'),
(11,'','1181f7d3-92b4-4145-bafb-352452223673',0,'http://localhost:3005/uploads/soal-CIFT/1-page/a2.png','2026-11-19 03:49:42.323703'),
(12,'','1181f7d3-92b4-4145-bafb-352452223673',0,'http://localhost:3005/uploads/soal-CIFT/1-page/b2.png','2026-11-19 03:49:42.325021'),
(13,'','1181f7d3-92b4-4145-bafb-352452223673',0,'http://localhost:3005/uploads/soal-CIFT/1-page/c2.png','2026-11-19 03:49:42.326369'),
(14,'','1181f7d3-92b4-4145-bafb-352452223673',0,'http://localhost:3005/uploads/soal-CIFT/1-page/d2.png','2026-11-19 03:49:42.327723'),
(15,'','1181f7d3-92b4-4145-bafb-352452223673',0,'http://localhost:3005/uploads/soal-CIFT/1-page/e2.png','2026-11-19 03:49:42.328961'),
(16,'','26292587-b4a9-433c-8be4-e3281ad34bb9',0,'http://localhost:3005/uploads/soal-CIFT/2/a1.png','2026-11-19 03:49:42.333964'),
(17,'','26292587-b4a9-433c-8be4-e3281ad34bb9',1,'http://localhost:3005/uploads/soal-CIFT/2/b1.png','2026-11-19 03:49:42.335330'),
(18,'','26292587-b4a9-433c-8be4-e3281ad34bb9',0,'http://localhost:3005/uploads/soal-CIFT/2/c1.png','2026-11-19 03:49:42.336669'),
(19,'','26292587-b4a9-433c-8be4-e3281ad34bb9',0,'http://localhost:3005/uploads/soal-CIFT/2/d1.png','2026-11-19 03:49:42.337994'),
(20,'','26292587-b4a9-433c-8be4-e3281ad34bb9',0,'http://localhost:3005/uploads/soal-CIFT/2/e1.png','2026-11-19 03:49:42.339369'),
(21,'','26292587-b4a9-433c-8be4-e3281ad34bb9',0,'http://localhost:3005/uploads/soal-CIFT/2/a1.png','2026-11-19 03:49:42.340839'),
(22,'','90f72a07-0fa6-4218-8a65-4cdc828af6d3',0,'http://localhost:3005/uploads/soal-CIFT/2/a2.png','2026-11-19 03:49:42.343745'),
(23,'','90f72a07-0fa6-4218-8a65-4cdc828af6d3',0,'http://localhost:3005/uploads/soal-CIFT/2/b2.png','2026-11-19 03:49:42.345979'),
(24,'','90f72a07-0fa6-4218-8a65-4cdc828af6d3',1,'http://localhost:3005/uploads/soal-CIFT/2/c2.png','2026-11-19 03:49:42.347380'),
(25,'','90f72a07-0fa6-4218-8a65-4cdc828af6d3',0,'http://localhost:3005/uploads/soal-CIFT/2/d2.png','2026-11-19 03:49:42.348722'),
(26,'','90f72a07-0fa6-4218-8a65-4cdc828af6d3',0,'http://localhost:3005/uploads/soal-CIFT/2/e2.png','2026-11-19 03:49:42.350024'),
(27,'','90f72a07-0fa6-4218-8a65-4cdc828af6d3',0,'http://localhost:3005/uploads/soal-CIFT/2/f2.png','2026-11-19 03:49:42.351400'),
(28,'','c80e1cb6-353f-4f74-81a0-4907ddb4cd17',0,'http://localhost:3005/uploads/soal-CIFT/2/a3.png','2026-11-19 03:49:42.355674'),
(29,'','c80e1cb6-353f-4f74-81a0-4907ddb4cd17',1,'http://localhost:3005/uploads/soal-CIFT/2/b3.png','2026-11-19 03:49:42.357409'),
(30,'','c80e1cb6-353f-4f74-81a0-4907ddb4cd17',0,'http://localhost:3005/uploads/soal-CIFT/2/c3.png','2026-11-19 03:49:42.358884'),
(31,'','c80e1cb6-353f-4f74-81a0-4907ddb4cd17',0,'http://localhost:3005/uploads/soal-CIFT/2/d3.png','2026-11-19 03:49:42.360238'),
(32,'','c80e1cb6-353f-4f74-81a0-4907ddb4cd17',0,'http://localhost:3005/uploads/soal-CIFT/2/e3.png','2026-11-19 03:49:42.361682'),
(33,'','c80e1cb6-353f-4f74-81a0-4907ddb4cd17',0,'http://localhost:3005/uploads/soal-CIFT/2/f3.png','2026-11-19 03:49:42.363201'),
(34,'','44e0e528-bfda-4d09-ada0-19a4838a5814',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a1.png','2026-11-19 03:49:42.366096'),
(35,'','44e0e528-bfda-4d09-ada0-19a4838a5814',0,'http://localhost:3005/uploads/soal-CIFT/3-page/b1.png','2026-11-19 03:49:42.367844'),
(36,'','44e0e528-bfda-4d09-ada0-19a4838a5814',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c1.png','2026-11-19 03:49:42.369254'),
(37,'','44e0e528-bfda-4d09-ada0-19a4838a5814',1,'http://localhost:3005/uploads/soal-CIFT/3-page/d1.png','2026-11-19 03:49:42.370614'),
(38,'','44e0e528-bfda-4d09-ada0-19a4838a5814',0,'http://localhost:3005/uploads/soal-CIFT/3-page/e1.png','2026-11-19 03:49:42.371999'),
(39,'','44e0e528-bfda-4d09-ada0-19a4838a5814',0,'http://localhost:3005/uploads/soal-CIFT/3-page/f1.png','2026-11-19 03:49:42.373345'),
(40,'','cb10931d-d8a9-44fb-9fe7-750e149e1a2f',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a2.png','2026-11-19 03:49:42.376070'),
(41,'','cb10931d-d8a9-44fb-9fe7-750e149e1a2f',0,'http://localhost:3005/uploads/soal-CIFT/3-page/b2.png','2026-11-19 03:49:42.377446'),
(42,'','cb10931d-d8a9-44fb-9fe7-750e149e1a2f',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c2.png','2026-11-19 03:49:42.378922'),
(43,'','cb10931d-d8a9-44fb-9fe7-750e149e1a2f',0,'http://localhost:3005/uploads/soal-CIFT/3-page/d2.png','2026-11-19 03:49:42.380331'),
(44,'','cb10931d-d8a9-44fb-9fe7-750e149e1a2f',1,'http://localhost:3005/uploads/soal-CIFT/3-page/e2.png','2026-11-19 03:49:42.381788'),
(45,'','cb10931d-d8a9-44fb-9fe7-750e149e1a2f',0,'http://localhost:3005/uploads/soal-CIFT/3-page/f2.png','2026-11-19 03:49:42.383183'),
(46,'','7764035f-4240-42c0-ba54-868c1d1ff381',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a3.png','2026-11-19 03:49:42.387837'),
(47,'','7764035f-4240-42c0-ba54-868c1d1ff381',1,'http://localhost:3005/uploads/soal-CIFT/3-page/b3.png','2026-11-19 03:49:42.389863'),
(48,'','7764035f-4240-42c0-ba54-868c1d1ff381',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c3.png','2026-11-19 03:49:42.391433'),
(49,'','7764035f-4240-42c0-ba54-868c1d1ff381',0,'http://localhost:3005/uploads/soal-CIFT/3-page/d3.png','2026-11-19 03:49:42.393630'),
(50,'','7764035f-4240-42c0-ba54-868c1d1ff381',0,'http://localhost:3005/uploads/soal-CIFT/3-page/e3.png','2026-11-19 03:49:42.395220'),
(51,'','7764035f-4240-42c0-ba54-868c1d1ff381',0,'http://localhost:3005/uploads/soal-CIFT/3-page/f3.png','2026-11-19 03:49:42.396908'),
(52,'','dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a4.png','2026-11-19 03:49:42.400121'),
(53,'','dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf',0,'http://localhost:3005/uploads/soal-CIFT/3-page/b4.png','2026-11-19 03:49:42.401989'),
(54,'','dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c4.png','2026-11-19 03:49:42.403477'),
(55,'','dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf',1,'http://localhost:3005/uploads/soal-CIFT/3-page/d4.png','2026-11-19 03:49:42.405078'),
(56,'','dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf',0,'http://localhost:3005/uploads/soal-CIFT/3-page/e4.png','2026-11-19 03:49:42.406795'),
(57,'','dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf',0,'http://localhost:3005/uploads/soal-CIFT/3-page/f4.png','2026-11-19 03:49:42.408385'),
(58,'','1eec08b1-2e0f-476f-9f78-fd8fbeb756cb',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a5.png','2026-11-19 03:49:42.411498'),
(59,'','1eec08b1-2e0f-476f-9f78-fd8fbeb756cb',1,'http://localhost:3005/uploads/soal-CIFT/3-page/b5.png','2026-11-19 03:49:42.412872'),
(60,'','1eec08b1-2e0f-476f-9f78-fd8fbeb756cb',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c5.png','2026-11-19 03:49:42.414199'),
(61,'','1eec08b1-2e0f-476f-9f78-fd8fbeb756cb',0,'http://localhost:3005/uploads/soal-CIFT/3-page/d5.png','2026-11-19 03:49:42.415559'),
(62,'','1eec08b1-2e0f-476f-9f78-fd8fbeb756cb',0,'http://localhost:3005/uploads/soal-CIFT/3-page/e5.png','2026-11-19 03:49:42.416975'),
(63,'','1eec08b1-2e0f-476f-9f78-fd8fbeb756cb',0,'http://localhost:3005/uploads/soal-CIFT/3-page/f5.png','2026-11-19 03:49:42.418399'),
(64,'','be84690e-5363-4079-a285-f77e7803c694',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a6.png','2026-11-19 03:49:42.422873'),
(65,'','be84690e-5363-4079-a285-f77e7803c694',0,'http://localhost:3005/uploads/soal-CIFT/3-page/b6.png','2026-11-19 03:49:42.424530'),
(66,'','be84690e-5363-4079-a285-f77e7803c694',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c6.png','2026-11-19 03:49:42.425862'),
(67,'','be84690e-5363-4079-a285-f77e7803c694',0,'http://localhost:3005/uploads/soal-CIFT/3-page/d6.png','2026-11-19 03:49:42.427372'),
(68,'','be84690e-5363-4079-a285-f77e7803c694',0,'http://localhost:3005/uploads/soal-CIFT/3-page/e6.png','2026-11-19 03:49:42.428894'),
(69,'','be84690e-5363-4079-a285-f77e7803c694',1,'http://localhost:3005/uploads/soal-CIFT/3-page/f6.png','2026-11-19 03:49:42.430294'),
(70,'','d6687ca0-c343-4957-a35f-cde2305de0a6',0,'http://localhost:3005/uploads/soal-CIFT/4-page/a1.png','2026-11-19 03:49:42.433260'),
(71,'','d6687ca0-c343-4957-a35f-cde2305de0a6',0,'http://localhost:3005/uploads/soal-CIFT/4-page/b1.png','2026-11-19 03:49:42.434730'),
(72,'','d6687ca0-c343-4957-a35f-cde2305de0a6',1,'http://localhost:3005/uploads/soal-CIFT/4-page/c1.png','2026-11-19 03:49:42.436004'),
(73,'','d6687ca0-c343-4957-a35f-cde2305de0a6',0,'http://localhost:3005/uploads/soal-CIFT/4-page/d1.png','2026-11-19 03:49:42.437355'),
(74,'','d6687ca0-c343-4957-a35f-cde2305de0a6',0,'http://localhost:3005/uploads/soal-CIFT/4-page/e1.png','2026-11-19 03:49:42.438767'),
(75,'','d6687ca0-c343-4957-a35f-cde2305de0a6',0,'http://localhost:3005/uploads/soal-CIFT/4-page/f1.png','2026-11-19 03:49:42.440457'),
(76,'','7ef17fe8-c461-40d9-8d64-d64d8eb848fa',0,'http://localhost:3005/uploads/soal-CIFT/4-page/a2.png','2026-11-19 03:49:42.443248'),
(77,'','7ef17fe8-c461-40d9-8d64-d64d8eb848fa',1,'http://localhost:3005/uploads/soal-CIFT/4-page/b2.png','2026-11-19 03:49:42.444618'),
(78,'','7ef17fe8-c461-40d9-8d64-d64d8eb848fa',0,'http://localhost:3005/uploads/soal-CIFT/4-page/c2.png','2026-11-19 03:49:42.445950'),
(79,'','7ef17fe8-c461-40d9-8d64-d64d8eb848fa',0,'http://localhost:3005/uploads/soal-CIFT/4-page/d2.png','2026-11-19 03:49:42.447372'),
(80,'','7ef17fe8-c461-40d9-8d64-d64d8eb848fa',0,'http://localhost:3005/uploads/soal-CIFT/4-page/e2.png','2026-11-19 03:49:42.448756'),
(81,'','7ef17fe8-c461-40d9-8d64-d64d8eb848fa',0,'http://localhost:3005/uploads/soal-CIFT/4-page/f2.png','2026-11-19 03:49:42.450086'),
(82,'','4a3b4485-085a-4402-a01b-4ea1c2e182ff',0,'http://localhost:3005/uploads/soal-CIFT/4-page/a3.png','2026-11-19 03:49:42.452788'),
(83,'','4a3b4485-085a-4402-a01b-4ea1c2e182ff',1,'http://localhost:3005/uploads/soal-CIFT/4-page/b3.png','2026-11-19 03:49:42.454083'),
(84,'','4a3b4485-085a-4402-a01b-4ea1c2e182ff',0,'http://localhost:3005/uploads/soal-CIFT/4-page/c3.png','2026-11-19 03:49:42.455333'),
(85,'','4a3b4485-085a-4402-a01b-4ea1c2e182ff',0,'http://localhost:3005/uploads/soal-CIFT/4-page/d3.png','2026-11-19 03:49:42.456678'),
(86,'','4a3b4485-085a-4402-a01b-4ea1c2e182ff',0,'http://localhost:3005/uploads/soal-CIFT/4-page/e3.png','2026-11-19 03:49:42.457955'),
(87,'','4a3b4485-085a-4402-a01b-4ea1c2e182ff',0,'http://localhost:3005/uploads/soal-CIFT/4-page/f3.png','2026-11-19 03:49:42.459195'),
(88,'','fca6d9f5-ec9b-4dec-affd-685ac52362bf',0,'http://localhost:3005/uploads/soal-CIFT/4-page/a4.png','2026-11-19 03:49:42.461806'),
(89,'','fca6d9f5-ec9b-4dec-affd-685ac52362bf',0,'http://localhost:3005/uploads/soal-CIFT/4-page/b4.png','2026-11-19 03:49:42.463101'),
(90,'','fca6d9f5-ec9b-4dec-affd-685ac52362bf',0,'http://localhost:3005/uploads/soal-CIFT/4-page/c4.png','2026-11-19 03:49:42.464396'),
(91,'','fca6d9f5-ec9b-4dec-affd-685ac52362bf',0,'http://localhost:3005/uploads/soal-CIFT/4-page/d4.png','2026-11-19 03:49:42.465703'),
(92,'','fca6d9f5-ec9b-4dec-affd-685ac52362bf',1,'http://localhost:3005/uploads/soal-CIFT/4-page/e4.png','2026-11-19 03:49:42.466963'),
(93,'','fca6d9f5-ec9b-4dec-affd-685ac52362bf',0,'http://localhost:3005/uploads/soal-CIFT/4-page/f4.png','2026-11-19 03:49:42.468228'),
(94,'','00e73cf9-6021-4a2d-b63b-14d2a56d2db6',0,'http://localhost:3005/uploads/soal-CIFT/5-page/a1.png','2026-11-19 03:49:42.472210'),
(95,'','00e73cf9-6021-4a2d-b63b-14d2a56d2db6',0,'http://localhost:3005/uploads/soal-CIFT/5-page/b1.png','2026-11-19 03:49:42.473503'),
(96,'','00e73cf9-6021-4a2d-b63b-14d2a56d2db6',0,'http://localhost:3005/uploads/soal-CIFT/5-page/c1.png','2026-11-19 03:49:42.474801'),
(97,'','00e73cf9-6021-4a2d-b63b-14d2a56d2db6',0,'http://localhost:3005/uploads/soal-CIFT/5-page/d1.png','2026-11-19 03:49:42.476176'),
(98,'','00e73cf9-6021-4a2d-b63b-14d2a56d2db6',0,'http://localhost:3005/uploads/soal-CIFT/5-page/e1.png','2026-11-19 03:49:42.477525'),
(99,'','283b36aa-492f-4214-8d9f-7753984d86d5',0,'http://localhost:3005/uploads/soal-CIFT/5-page/a2.png','2026-11-19 03:49:42.480144'),
(100,'','283b36aa-492f-4214-8d9f-7753984d86d5',0,'http://localhost:3005/uploads/soal-CIFT/5-page/b2.png','2026-11-19 03:49:42.481554'),
(101,'','283b36aa-492f-4214-8d9f-7753984d86d5',0,'http://localhost:3005/uploads/soal-CIFT/5-page/c2.png','2026-11-19 03:49:42.482843'),
(102,'','283b36aa-492f-4214-8d9f-7753984d86d5',0,'http://localhost:3005/uploads/soal-CIFT/5-page/d2.png','2026-11-19 03:49:42.484126'),
(103,'','283b36aa-492f-4214-8d9f-7753984d86d5',0,'http://localhost:3005/uploads/soal-CIFT/5-page/e2.png','2026-11-19 03:49:42.485351'),
(104,'','41860551-5530-4038-bb57-a03f965d42d6',0,'http://localhost:3005/uploads/soal-CIFT/6-page/a1.png','2026-11-19 03:49:42.489227'),
(105,'','41860551-5530-4038-bb57-a03f965d42d6',1,'http://localhost:3005/uploads/soal-CIFT/6-page/b1.png','2026-11-19 03:49:42.490624'),
(106,'','41860551-5530-4038-bb57-a03f965d42d6',0,'http://localhost:3005/uploads/soal-CIFT/6-page/c1.png','2026-11-19 03:49:42.491882'),
(107,'','41860551-5530-4038-bb57-a03f965d42d6',0,'http://localhost:3005/uploads/soal-CIFT/6-page/d1.png','2026-11-19 03:49:42.493139'),
(108,'','41860551-5530-4038-bb57-a03f965d42d6',1,'http://localhost:3005/uploads/soal-CIFT/6-page/e1.png','2026-11-19 03:49:42.494438'),
(109,'','dda1f472-efee-4c81-b020-2b45a3458017',1,'http://localhost:3005/uploads/soal-CIFT/6-page/a2.png','2026-11-19 03:49:42.496957'),
(110,'','dda1f472-efee-4c81-b020-2b45a3458017',0,'http://localhost:3005/uploads/soal-CIFT/6-page/b2.png','2026-11-19 03:49:42.498225'),
(111,'','dda1f472-efee-4c81-b020-2b45a3458017',0,'http://localhost:3005/uploads/soal-CIFT/6-page/c2.png','2026-11-19 03:49:42.499511'),
(112,'','dda1f472-efee-4c81-b020-2b45a3458017',0,'http://localhost:3005/uploads/soal-CIFT/6-page/d2.png','2026-11-19 03:49:42.500788'),
(113,'','dda1f472-efee-4c81-b020-2b45a3458017',1,'http://localhost:3005/uploads/soal-CIFT/6-page/e2.png','2026-11-19 03:49:42.502154'),
(114,'','4501ebea-bc37-45b8-b5e6-44118b606503',1,'http://localhost:3005/uploads/soal-CIFT/6-page/a3.png','2026-11-19 03:49:42.505023'),
(115,'','4501ebea-bc37-45b8-b5e6-44118b606503',0,'http://localhost:3005/uploads/soal-CIFT/6-page/b3.png','2026-11-19 03:49:42.506364'),
(116,'','4501ebea-bc37-45b8-b5e6-44118b606503',0,'http://localhost:3005/uploads/soal-CIFT/6-page/c3.png','2026-11-19 03:49:42.507708'),
(117,'','4501ebea-bc37-45b8-b5e6-44118b606503',1,'http://localhost:3005/uploads/soal-CIFT/6-page/d3.png','2026-11-19 03:49:42.508956'),
(118,'','4501ebea-bc37-45b8-b5e6-44118b606503',0,'http://localhost:3005/uploads/soal-CIFT/6-page/e3.png','2026-11-19 03:49:42.510246'),
(119,'','b7de17e0-48cd-41cc-8f26-bc99b889184f',0,'http://localhost:3005/uploads/soal-CIFT/6-page/a4.png','2026-11-19 03:49:42.512720'),
(120,'','b7de17e0-48cd-41cc-8f26-bc99b889184f',0,'http://localhost:3005/uploads/soal-CIFT/6-page/b4.png','2026-11-19 03:49:42.513913'),
(121,'','b7de17e0-48cd-41cc-8f26-bc99b889184f',1,'http://localhost:3005/uploads/soal-CIFT/6-page/c4.png','2026-11-19 03:49:42.515166'),
(122,'','b7de17e0-48cd-41cc-8f26-bc99b889184f',0,'http://localhost:3005/uploads/soal-CIFT/6-page/d4.png','2026-11-19 03:49:42.516374'),
(123,'','b7de17e0-48cd-41cc-8f26-bc99b889184f',1,'http://localhost:3005/uploads/soal-CIFT/6-page/e4.png','2026-11-19 03:49:42.517619'),
(124,'','30bc5e6a-e612-4cca-85aa-29e93e7fa5ff',0,'http://localhost:3005/uploads/soal-CIFT/6-page/a5.png','2026-11-19 03:49:42.520237'),
(125,'','30bc5e6a-e612-4cca-85aa-29e93e7fa5ff',1,'http://localhost:3005/uploads/soal-CIFT/6-page/b5.png','2026-11-19 03:49:42.521546'),
(126,'','30bc5e6a-e612-4cca-85aa-29e93e7fa5ff',0,'http://localhost:3005/uploads/soal-CIFT/6-page/c5.png','2026-11-19 03:49:42.522769'),
(127,'','30bc5e6a-e612-4cca-85aa-29e93e7fa5ff',0,'http://localhost:3005/uploads/soal-CIFT/6-page/d5.png','2026-11-19 03:49:42.524052'),
(128,'','30bc5e6a-e612-4cca-85aa-29e93e7fa5ff',1,'http://localhost:3005/uploads/soal-CIFT/6-page/e5.png','2026-11-19 03:49:42.525249'),
(129,'','c954cc60-7793-4dfc-a12d-ac3c1e5723a3',1,'http://localhost:3005/uploads/soal-CIFT/6-page/a6.png','2026-11-19 03:49:42.527724'),
(130,'','c954cc60-7793-4dfc-a12d-ac3c1e5723a3',0,'http://localhost:3005/uploads/soal-CIFT/6-page/b6.png','2026-11-19 03:49:42.528983'),
(131,'','c954cc60-7793-4dfc-a12d-ac3c1e5723a3',0,'http://localhost:3005/uploads/soal-CIFT/6-page/c6.png','2026-11-19 03:49:42.530292'),
(132,'','c954cc60-7793-4dfc-a12d-ac3c1e5723a3',1,'http://localhost:3005/uploads/soal-CIFT/6-page/d6.png','2026-11-19 03:49:42.531666'),
(133,'','c954cc60-7793-4dfc-a12d-ac3c1e5723a3',0,'http://localhost:3005/uploads/soal-CIFT/6-page/e6.png','2026-11-19 03:49:42.532849'),
(134,'','5c7b6be6-570a-409d-af50-a0e8b2a9227c',0,'http://localhost:3005/uploads/soal-CIFT/7-page/a1.png','2026-11-19 03:49:42.536185'),
(135,'','5c7b6be6-570a-409d-af50-a0e8b2a9227c',1,'http://localhost:3005/uploads/soal-CIFT/7-page/b1.png','2026-11-19 03:49:42.537761'),
(136,'','5c7b6be6-570a-409d-af50-a0e8b2a9227c',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c1.png','2026-11-19 03:49:42.539128'),
(137,'','5c7b6be6-570a-409d-af50-a0e8b2a9227c',0,'http://localhost:3005/uploads/soal-CIFT/7-page/d1.png','2026-11-19 03:49:42.540484'),
(138,'','5c7b6be6-570a-409d-af50-a0e8b2a9227c',1,'http://localhost:3005/uploads/soal-CIFT/7-page/e1.png','2026-11-19 03:49:42.541727'),
(139,'','98419f01-eb45-4fd5-8c4d-ee96a0145169',0,'http://localhost:3005/uploads/soal-CIFT/7-page/a2.png','2026-11-19 03:49:42.544554'),
(140,'','98419f01-eb45-4fd5-8c4d-ee96a0145169',1,'http://localhost:3005/uploads/soal-CIFT/7-page/b2.png','2026-11-19 03:49:42.545784'),
(141,'','98419f01-eb45-4fd5-8c4d-ee96a0145169',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c2.png','2026-11-19 03:49:42.546940'),
(142,'','98419f01-eb45-4fd5-8c4d-ee96a0145169',0,'http://localhost:3005/uploads/soal-CIFT/7-page/d2.png','2026-11-19 03:49:42.548260'),
(143,'','98419f01-eb45-4fd5-8c4d-ee96a0145169',1,'http://localhost:3005/uploads/soal-CIFT/7-page/e2.png','2026-11-19 03:49:42.549698'),
(144,'','6259bc67-d038-4d5b-990b-0e029c6790ed',1,'http://localhost:3005/uploads/soal-CIFT/7-page/a3.png','2026-11-19 03:49:42.552720'),
(145,'','6259bc67-d038-4d5b-990b-0e029c6790ed',0,'http://localhost:3005/uploads/soal-CIFT/7-page/b3.png','2026-11-19 03:49:42.554034'),
(146,'','6259bc67-d038-4d5b-990b-0e029c6790ed',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c3.png','2026-11-19 03:49:42.555280'),
(147,'','6259bc67-d038-4d5b-990b-0e029c6790ed',1,'http://localhost:3005/uploads/soal-CIFT/7-page/d3.png','2026-11-19 03:49:42.558041'),
(148,'','6259bc67-d038-4d5b-990b-0e029c6790ed',0,'http://localhost:3005/uploads/soal-CIFT/7-page/e3.png','2026-11-19 03:49:42.559453'),
(149,'','962c0aeb-9214-46c6-9ab5-00d3a24873de',0,'http://localhost:3005/uploads/soal-CIFT/7-page/a4.png','2026-11-19 03:49:42.562028'),
(150,'','962c0aeb-9214-46c6-9ab5-00d3a24873de',1,'http://localhost:3005/uploads/soal-CIFT/7-page/b4.png','2026-11-19 03:49:42.563293'),
(151,'','962c0aeb-9214-46c6-9ab5-00d3a24873de',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c4.png','2026-11-19 03:49:42.564528'),
(152,'','962c0aeb-9214-46c6-9ab5-00d3a24873de',1,'http://localhost:3005/uploads/soal-CIFT/7-page/d4.png','2026-11-19 03:49:42.565754'),
(153,'','962c0aeb-9214-46c6-9ab5-00d3a24873de',0,'http://localhost:3005/uploads/soal-CIFT/7-page/e4.png','2026-11-19 03:49:42.567067'),
(154,'','ef2ab6d9-1488-43bf-8401-4509740f61b1',1,'http://localhost:3005/uploads/soal-CIFT/7-page/a5.png','2026-11-19 03:49:42.570310'),
(155,'','ef2ab6d9-1488-43bf-8401-4509740f61b1',0,'http://localhost:3005/uploads/soal-CIFT/7-page/b5.png','2026-11-19 03:49:42.571678'),
(156,'','ef2ab6d9-1488-43bf-8401-4509740f61b1',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c5.png','2026-11-19 03:49:42.572890'),
(157,'','ef2ab6d9-1488-43bf-8401-4509740f61b1',0,'http://localhost:3005/uploads/soal-CIFT/7-page/d5.png','2026-11-19 03:49:42.574205'),
(158,'','ef2ab6d9-1488-43bf-8401-4509740f61b1',1,'http://localhost:3005/uploads/soal-CIFT/7-page/e5.png','2026-11-19 03:49:42.575586'),
(159,'','4184e58f-dc00-4df8-b12f-4946032d5536',0,'http://localhost:3005/uploads/soal-CIFT/7-page/a6.png','2026-11-19 03:49:42.578394'),
(160,'','4184e58f-dc00-4df8-b12f-4946032d5536',0,'http://localhost:3005/uploads/soal-CIFT/7-page/b6.png','2026-11-19 03:49:42.579715'),
(161,'','4184e58f-dc00-4df8-b12f-4946032d5536',1,'http://localhost:3005/uploads/soal-CIFT/7-page/c6.png','2026-11-19 03:49:42.580928'),
(162,'','4184e58f-dc00-4df8-b12f-4946032d5536',1,'http://localhost:3005/uploads/soal-CIFT/7-page/d6.png','2026-11-19 03:49:42.582204'),
(163,'','4184e58f-dc00-4df8-b12f-4946032d5536',0,'http://localhost:3005/uploads/soal-CIFT/7-page/e6.png','2026-11-19 03:49:42.583444'),
(164,'','ec3d1ee4-4631-497d-8495-f5481efb0c48',0,'http://localhost:3005/uploads/soal-CIFT/7-page/a7.png','2026-11-19 03:49:42.586056'),
(165,'','ec3d1ee4-4631-497d-8495-f5481efb0c48',1,'http://localhost:3005/uploads/soal-CIFT/7-page/b7.png','2026-11-19 03:49:42.587315'),
(166,'','ec3d1ee4-4631-497d-8495-f5481efb0c48',1,'http://localhost:3005/uploads/soal-CIFT/7-page/c7.png','2026-11-19 03:49:42.588602'),
(167,'','ec3d1ee4-4631-497d-8495-f5481efb0c48',0,'http://localhost:3005/uploads/soal-CIFT/7-page/d7.png','2026-11-19 03:49:42.589798'),
(168,'','ec3d1ee4-4631-497d-8495-f5481efb0c48',0,'http://localhost:3005/uploads/soal-CIFT/7-page/e7.png','2026-11-19 03:49:42.591034'),
(169,'','bd2ab6e5-6818-4365-9ca9-0e88c4699cbc',1,'http://localhost:3005/uploads/soal-CIFT/7-page/a8.png','2026-11-19 03:49:42.594168'),
(170,'','bd2ab6e5-6818-4365-9ca9-0e88c4699cbc',1,'http://localhost:3005/uploads/soal-CIFT/7-page/b8.png','2026-11-19 03:49:42.595737'),
(171,'','bd2ab6e5-6818-4365-9ca9-0e88c4699cbc',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c8.png','2026-11-19 03:49:42.597218'),
(172,'','bd2ab6e5-6818-4365-9ca9-0e88c4699cbc',0,'http://localhost:3005/uploads/soal-CIFT/7-page/d8.png','2026-11-19 03:49:42.598570'),
(173,'','bd2ab6e5-6818-4365-9ca9-0e88c4699cbc',0,'http://localhost:3005/uploads/soal-CIFT/7-page/e8.png','2026-11-19 03:49:42.599732'),
(174,'','80aaa05e-1d46-4187-bfd0-ebd882589201',0,'http://localhost:3005/uploads/soal-CIFT/8-page/a1.png','2026-11-19 03:49:42.603725'),
(175,'','80aaa05e-1d46-4187-bfd0-ebd882589201',0,'http://localhost:3005/uploads/soal-CIFT/8-page/b1.png','2026-11-19 03:49:42.604936'),
(176,'','80aaa05e-1d46-4187-bfd0-ebd882589201',0,'http://localhost:3005/uploads/soal-CIFT/8-page/c1.png','2026-11-19 03:49:42.606201'),
(177,'','80aaa05e-1d46-4187-bfd0-ebd882589201',0,'http://localhost:3005/uploads/soal-CIFT/8-page/d1.png','2026-11-19 03:49:42.607440'),
(178,'','80aaa05e-1d46-4187-bfd0-ebd882589201',0,'http://localhost:3005/uploads/soal-CIFT/8-page/e1.png','2026-11-19 03:49:42.608820'),
(179,'','80aaa05e-1d46-4187-bfd0-ebd882589201',0,'http://localhost:3005/uploads/soal-CIFT/8-page/f1.png','2026-11-19 03:49:42.610042'),
(180,'','f4f22e53-e3f2-4801-bcd0-a6e96ca194e0',0,'http://localhost:3005/uploads/soal-CIFT/8-page/a2.png','2026-11-19 03:49:42.612438'),
(181,'','f4f22e53-e3f2-4801-bcd0-a6e96ca194e0',0,'http://localhost:3005/uploads/soal-CIFT/8-page/b2.png','2026-11-19 03:49:42.613618'),
(182,'','f4f22e53-e3f2-4801-bcd0-a6e96ca194e0',0,'http://localhost:3005/uploads/soal-CIFT/8-page/c2.png','2026-11-19 03:49:42.614817'),
(183,'','f4f22e53-e3f2-4801-bcd0-a6e96ca194e0',0,'http://localhost:3005/uploads/soal-CIFT/8-page/d2.png','2026-11-19 03:49:42.616049'),
(184,'','f4f22e53-e3f2-4801-bcd0-a6e96ca194e0',0,'http://localhost:3005/uploads/soal-CIFT/8-page/e2.png','2026-11-19 03:49:42.617293'),
(185,'','f4f22e53-e3f2-4801-bcd0-a6e96ca194e0',0,'http://localhost:3005/uploads/soal-CIFT/8-page/f2.png','2026-11-19 03:49:42.618553'),
(186,'','8c58c898-7fce-46e3-8029-0b8aa08bff9d',0,'http://localhost:3005/uploads/soal-CIFT/8-page/a3.png','2026-11-19 03:49:42.621137'),
(187,'','8c58c898-7fce-46e3-8029-0b8aa08bff9d',0,'http://localhost:3005/uploads/soal-CIFT/8-page/b3.png','2026-11-19 03:49:42.622473'),
(188,'','8c58c898-7fce-46e3-8029-0b8aa08bff9d',0,'http://localhost:3005/uploads/soal-CIFT/8-page/c3.png','2026-11-19 03:49:42.623771'),
(189,'','8c58c898-7fce-46e3-8029-0b8aa08bff9d',0,'http://localhost:3005/uploads/soal-CIFT/8-page/d3.png','2026-11-19 03:49:42.624972'),
(190,'','8c58c898-7fce-46e3-8029-0b8aa08bff9d',0,'http://localhost:3005/uploads/soal-CIFT/8-page/e3.png','2026-11-19 03:49:42.626264'),
(191,'','8c58c898-7fce-46e3-8029-0b8aa08bff9d',0,'http://localhost:3005/uploads/soal-CIFT/8-page/f3.png','2026-11-19 03:49:42.627696'),
(192,'','2ab29dd5-24d8-43e8-b37e-7de68a3de19b',0,'http://localhost:3005/uploads/soal-CIFT/9-page/a1.png','2026-11-19 03:49:42.631574'),
(193,'','2ab29dd5-24d8-43e8-b37e-7de68a3de19b',0,'http://localhost:3005/uploads/soal-CIFT/9-page/b1.png','2026-11-19 03:49:42.632866'),
(194,'','2ab29dd5-24d8-43e8-b37e-7de68a3de19b',0,'http://localhost:3005/uploads/soal-CIFT/9-page/c1.png','2026-11-19 03:49:42.634171'),
(195,'','2ab29dd5-24d8-43e8-b37e-7de68a3de19b',0,'http://localhost:3005/uploads/soal-CIFT/9-page/d1.png','2026-11-19 03:49:42.635473'),
(196,'','2ab29dd5-24d8-43e8-b37e-7de68a3de19b',1,'http://localhost:3005/uploads/soal-CIFT/9-page/e1.png','2026-11-19 03:49:42.636697'),
(197,'','2ab29dd5-24d8-43e8-b37e-7de68a3de19b',0,'http://localhost:3005/uploads/soal-CIFT/9-page/f1.png','2026-11-19 03:49:42.637878'),
(198,'','ec39d52b-e3dc-4a22-add0-93fde37b7e8c',0,'http://localhost:3005/uploads/soal-CIFT/9-page/a2.png','2026-11-19 03:49:42.640425'),
(199,'','ec39d52b-e3dc-4a22-add0-93fde37b7e8c',0,'http://localhost:3005/uploads/soal-CIFT/9-page/b2.png','2026-11-19 03:49:42.641720'),
(200,'','ec39d52b-e3dc-4a22-add0-93fde37b7e8c',0,'http://localhost:3005/uploads/soal-CIFT/9-page/c2.png','2026-11-19 03:49:42.642977'),
(201,'','ec39d52b-e3dc-4a22-add0-93fde37b7e8c',0,'http://localhost:3005/uploads/soal-CIFT/9-page/d2.png','2026-11-19 03:49:42.644226'),
(202,'','ec39d52b-e3dc-4a22-add0-93fde37b7e8c',1,'http://localhost:3005/uploads/soal-CIFT/9-page/e2.png','2026-11-19 03:49:42.645444'),
(203,'','ec39d52b-e3dc-4a22-add0-93fde37b7e8c',0,'http://localhost:3005/uploads/soal-CIFT/9-page/f2.png','2026-11-19 03:49:42.646775'),
(204,'','0530f8aa-d01e-4326-a19e-71b542e60e16',0,'http://localhost:3005/uploads/soal-CIFT/9-page/a3.png','2026-11-19 03:49:42.650123'),
(205,'','0530f8aa-d01e-4326-a19e-71b542e60e16',0,'http://localhost:3005/uploads/soal-CIFT/9-page/b3.png','2026-11-19 03:49:42.651613'),
(206,'','0530f8aa-d01e-4326-a19e-71b542e60e16',0,'http://localhost:3005/uploads/soal-CIFT/9-page/c3.png','2026-11-19 03:49:42.653058'),
(207,'','0530f8aa-d01e-4326-a19e-71b542e60e16',0,'http://localhost:3005/uploads/soal-CIFT/9-page/d3.png','2026-11-19 03:49:42.654409'),
(208,'','0530f8aa-d01e-4326-a19e-71b542e60e16',1,'http://localhost:3005/uploads/soal-CIFT/9-page/e3.png','2026-11-19 03:49:42.655615'),
(209,'','0530f8aa-d01e-4326-a19e-71b542e60e16',0,'http://localhost:3005/uploads/soal-CIFT/9-page/f3.png','2026-11-19 03:49:42.656954'),
(210,'','8b9661cc-b483-4dfe-a548-1fe60379c0cc',0,'http://localhost:3005/uploads/soal-CIFT/9-page/a4.png','2026-11-19 03:49:42.659741'),
(211,'','8b9661cc-b483-4dfe-a548-1fe60379c0cc',1,'http://localhost:3005/uploads/soal-CIFT/9-page/b4.png','2026-11-19 03:49:42.660941'),
(212,'','8b9661cc-b483-4dfe-a548-1fe60379c0cc',0,'http://localhost:3005/uploads/soal-CIFT/9-page/c4.png','2026-11-19 03:49:42.662146'),
(213,'','8b9661cc-b483-4dfe-a548-1fe60379c0cc',0,'http://localhost:3005/uploads/soal-CIFT/9-page/d4.png','2026-11-19 03:49:42.663316'),
(214,'','8b9661cc-b483-4dfe-a548-1fe60379c0cc',0,'http://localhost:3005/uploads/soal-CIFT/9-page/e4.png','2026-11-19 03:49:42.664543'),
(215,'','8b9661cc-b483-4dfe-a548-1fe60379c0cc',0,'http://localhost:3005/uploads/soal-CIFT/9-page/f4.png','2026-11-19 03:49:42.665720'),
(216,'','27b797eb-f13c-44ef-b2c8-050e6f80c3e1',0,'http://localhost:3005/uploads/soal-CIFT/9-page/a5.png','2026-11-19 03:49:42.668094'),
(217,'','27b797eb-f13c-44ef-b2c8-050e6f80c3e1',0,'http://localhost:3005/uploads/soal-CIFT/9-page/b5.png','2026-11-19 03:49:42.669353'),
(218,'','27b797eb-f13c-44ef-b2c8-050e6f80c3e1',1,'http://localhost:3005/uploads/soal-CIFT/9-page/c5.png','2026-11-19 03:49:42.671691'),
(219,'','27b797eb-f13c-44ef-b2c8-050e6f80c3e1',0,'http://localhost:3005/uploads/soal-CIFT/9-page/d5.png','2026-11-19 03:49:42.672896'),
(220,'','27b797eb-f13c-44ef-b2c8-050e6f80c3e1',0,'http://localhost:3005/uploads/soal-CIFT/9-page/e5.png','2026-11-19 03:49:42.674098'),
(221,'','27b797eb-f13c-44ef-b2c8-050e6f80c3e1',0,'http://localhost:3005/uploads/soal-CIFT/9-page/f5.png','2026-11-19 03:49:42.675350'),
(222,'','0eb9ea31-7644-45a0-b2ca-4d707e9d92b4',0,'http://localhost:3005/uploads/soal-CIFT/10-page/a1.png','2026-11-19 03:49:42.677891'),
(223,'','0eb9ea31-7644-45a0-b2ca-4d707e9d92b4',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b1.png','2026-11-19 03:49:42.679165'),
(224,'','0eb9ea31-7644-45a0-b2ca-4d707e9d92b4',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c1.png','2026-11-19 03:49:42.680451'),
(225,'','0eb9ea31-7644-45a0-b2ca-4d707e9d92b4',1,'http://localhost:3005/uploads/soal-CIFT/10-page/d1.png','2026-11-19 03:49:42.681796'),
(226,'','0eb9ea31-7644-45a0-b2ca-4d707e9d92b4',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e1.png','2026-11-19 03:49:42.683066'),
(227,'','0eb9ea31-7644-45a0-b2ca-4d707e9d92b4',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f1.png','2026-11-19 03:49:42.684364'),
(228,'','39370496-5d6b-4b84-9c51-fd53b5b0081c',0,'http://localhost:3005/uploads/soal-CIFT/10-page/a2.png','2026-11-19 03:49:42.686735'),
(229,'','39370496-5d6b-4b84-9c51-fd53b5b0081c',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b2.png','2026-11-19 03:49:42.687916'),
(230,'','39370496-5d6b-4b84-9c51-fd53b5b0081c',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c2.png','2026-11-19 03:49:42.689192'),
(231,'','39370496-5d6b-4b84-9c51-fd53b5b0081c',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d2.png','2026-11-19 03:49:42.690612'),
(232,'','39370496-5d6b-4b84-9c51-fd53b5b0081c',1,'http://localhost:3005/uploads/soal-CIFT/10-page/e2.png','2026-11-19 03:49:42.691920'),
(233,'','39370496-5d6b-4b84-9c51-fd53b5b0081c',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f2.png','2026-11-19 03:49:42.693173'),
(234,'','c5290ea0-bd76-4a36-b60e-b7e9473f1345',0,'http://localhost:3005/uploads/soal-CIFT/10-page/a3.png','2026-11-19 03:49:42.695752'),
(235,'','c5290ea0-bd76-4a36-b60e-b7e9473f1345',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b3.png','2026-11-19 03:49:42.696930'),
(236,'','c5290ea0-bd76-4a36-b60e-b7e9473f1345',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c3.png','2026-11-19 03:49:42.698175'),
(237,'','c5290ea0-bd76-4a36-b60e-b7e9473f1345',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d3.png','2026-11-19 03:49:42.699394'),
(238,'','c5290ea0-bd76-4a36-b60e-b7e9473f1345',1,'http://localhost:3005/uploads/soal-CIFT/10-page/e3.png','2026-11-19 03:49:42.700713'),
(239,'','c5290ea0-bd76-4a36-b60e-b7e9473f1345',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f3.png','2026-11-19 03:49:42.701861'),
(240,'','f42ab0d9-124b-46d7-ae15-c63afbc236f2',1,'http://localhost:3005/uploads/soal-CIFT/10-page/a4.png','2026-11-19 03:49:42.705665'),
(241,'','f42ab0d9-124b-46d7-ae15-c63afbc236f2',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b4.png','2026-11-19 03:49:42.707155'),
(242,'','f42ab0d9-124b-46d7-ae15-c63afbc236f2',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c4.png','2026-11-19 03:49:42.708538'),
(243,'','f42ab0d9-124b-46d7-ae15-c63afbc236f2',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d4.png','2026-11-19 03:49:42.709977'),
(244,'','f42ab0d9-124b-46d7-ae15-c63afbc236f2',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e4.png','2026-11-19 03:49:42.711354'),
(245,'','f42ab0d9-124b-46d7-ae15-c63afbc236f2',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f4.png','2026-11-19 03:49:42.712749'),
(246,'','5612a74d-69f2-4734-a7a1-7901174d31ef',1,'http://localhost:3005/uploads/soal-CIFT/10-page/a5.png','2026-11-19 03:49:42.715336'),
(247,'','5612a74d-69f2-4734-a7a1-7901174d31ef',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b5.png','2026-11-19 03:49:42.716532'),
(248,'','5612a74d-69f2-4734-a7a1-7901174d31ef',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c5.png','2026-11-19 03:49:42.717792'),
(249,'','5612a74d-69f2-4734-a7a1-7901174d31ef',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d5.png','2026-11-19 03:49:42.719411'),
(250,'','5612a74d-69f2-4734-a7a1-7901174d31ef',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e5.png','2026-11-19 03:49:42.720870'),
(251,'','5612a74d-69f2-4734-a7a1-7901174d31ef',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f5.png','2026-11-19 03:49:42.722238'),
(252,'','348581d7-efc9-4fb4-aa7d-28137ecef6e7',1,'http://localhost:3005/uploads/soal-CIFT/10-page/a6.png','2026-11-19 03:49:42.724784'),
(253,'','348581d7-efc9-4fb4-aa7d-28137ecef6e7',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b6.png','2026-11-19 03:49:42.726022'),
(254,'','348581d7-efc9-4fb4-aa7d-28137ecef6e7',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c6.png','2026-11-19 03:49:42.727216'),
(255,'','348581d7-efc9-4fb4-aa7d-28137ecef6e7',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d6.png','2026-11-19 03:49:42.728403'),
(256,'','348581d7-efc9-4fb4-aa7d-28137ecef6e7',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e6.png','2026-11-19 03:49:42.729664'),
(257,'','348581d7-efc9-4fb4-aa7d-28137ecef6e7',1,'http://localhost:3005/uploads/soal-CIFT/10-page/f6.png','2026-11-19 03:49:42.730890'),
(258,'','29eeee26-bd93-485e-9d1c-2f7d39c60b7b',0,'http://localhost:3005/uploads/soal-CIFT/10-page/a7.png','2026-11-19 03:49:42.733378'),
(259,'','29eeee26-bd93-485e-9d1c-2f7d39c60b7b',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b7.png','2026-11-19 03:49:42.734560'),
(260,'','29eeee26-bd93-485e-9d1c-2f7d39c60b7b',1,'http://localhost:3005/uploads/soal-CIFT/10-page/c7.png','2026-11-19 03:49:42.735735'),
(261,'','29eeee26-bd93-485e-9d1c-2f7d39c60b7b',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d7.png','2026-11-19 03:49:42.736986'),
(262,'','29eeee26-bd93-485e-9d1c-2f7d39c60b7b',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e7.png','2026-11-19 03:49:42.738185'),
(263,'','29eeee26-bd93-485e-9d1c-2f7d39c60b7b',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f7.png','2026-11-19 03:49:42.739474'),
(264,'','654e346d-05a3-4b99-8774-b673905d52c3',0,'http://localhost:3005/uploads/soal-CIFT/10-page/a8.png','2026-11-19 03:49:42.741893'),
(265,'','654e346d-05a3-4b99-8774-b673905d52c3',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b8.png','2026-11-19 03:49:42.743165'),
(266,'','654e346d-05a3-4b99-8774-b673905d52c3',1,'http://localhost:3005/uploads/soal-CIFT/10-page/c8.png','2026-11-19 03:49:42.744418'),
(267,'','654e346d-05a3-4b99-8774-b673905d52c3',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d8.png','2026-11-19 03:49:42.745624'),
(268,'','654e346d-05a3-4b99-8774-b673905d52c3',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e8.png','2026-11-19 03:49:42.746885'),
(269,'','654e346d-05a3-4b99-8774-b673905d52c3',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f8.png','2026-11-19 03:49:42.748147'),
(270,'','d7363a9d-c98d-4872-b0be-e0842dfcf99c',0,'http://localhost:3005/uploads/soal-CIFT/11-page/a1.png','2026-11-19 03:49:42.751872'),
(271,'','d7363a9d-c98d-4872-b0be-e0842dfcf99c',0,'http://localhost:3005/uploads/soal-CIFT/11-page/b1.png','2026-11-19 03:49:42.753148'),
(272,'','d7363a9d-c98d-4872-b0be-e0842dfcf99c',0,'http://localhost:3005/uploads/soal-CIFT/11-page/c1.png','2026-11-19 03:49:42.754469'),
(273,'','d7363a9d-c98d-4872-b0be-e0842dfcf99c',0,'http://localhost:3005/uploads/soal-CIFT/11-page/d1.png','2026-11-19 03:49:42.755796'),
(274,'','d7363a9d-c98d-4872-b0be-e0842dfcf99c',0,'http://localhost:3005/uploads/soal-CIFT/11-page/e1.png','2026-11-19 03:49:42.756973'),
(275,'','116e3226-7c44-41b0-be00-2d595b394c60',0,'http://localhost:3005/uploads/soal-CIFT/11-page/a2.png','2026-11-19 03:49:42.760735'),
(276,'','116e3226-7c44-41b0-be00-2d595b394c60',0,'http://localhost:3005/uploads/soal-CIFT/11-page/b2.png','2026-11-19 03:49:42.762499'),
(277,'','116e3226-7c44-41b0-be00-2d595b394c60',0,'http://localhost:3005/uploads/soal-CIFT/11-page/c2.png','2026-11-19 03:49:42.763845'),
(278,'','116e3226-7c44-41b0-be00-2d595b394c60',0,'http://localhost:3005/uploads/soal-CIFT/11-page/d2.png','2026-11-19 03:49:42.765244'),
(279,'','116e3226-7c44-41b0-be00-2d595b394c60',0,'http://localhost:3005/uploads/soal-CIFT/11-page/e2.png','2026-11-19 03:49:42.766704'),
(280,'','f571aafc-eab4-441f-8fda-29d8afc0cf84',0,'http://localhost:3005/uploads/soal-CIFT/11-page/a3.png','2026-11-19 03:49:42.769719'),
(281,'','f571aafc-eab4-441f-8fda-29d8afc0cf84',0,'http://localhost:3005/uploads/soal-CIFT/11-page/b3.png','2026-11-19 03:49:42.770883'),
(282,'','f571aafc-eab4-441f-8fda-29d8afc0cf84',0,'http://localhost:3005/uploads/soal-CIFT/11-page/c3.png','2026-11-19 03:49:42.772085'),
(283,'','f571aafc-eab4-441f-8fda-29d8afc0cf84',0,'http://localhost:3005/uploads/soal-CIFT/11-page/d3.png','2026-11-19 03:49:42.773323'),
(284,'','f571aafc-eab4-441f-8fda-29d8afc0cf84',0,'http://localhost:3005/uploads/soal-CIFT/11-page/e3.png','2026-11-19 03:49:42.774495'),
(285,'','ba57a6ee-9320-42b3-a363-4516650068fb',0,'http://localhost:3005/uploads/soal-CIFT/12-page/a1.png','2026-11-19 03:49:42.778328'),
(286,'','ba57a6ee-9320-42b3-a363-4516650068fb',1,'http://localhost:3005/uploads/soal-CIFT/12-page/b1.png','2026-11-19 03:49:42.779562'),
(287,'','ba57a6ee-9320-42b3-a363-4516650068fb',0,'http://localhost:3005/uploads/soal-CIFT/12-page/c1.png','2026-11-19 03:49:42.780932'),
(288,'','ba57a6ee-9320-42b3-a363-4516650068fb',0,'http://localhost:3005/uploads/soal-CIFT/12-page/d1.png','2026-11-19 03:49:42.782256'),
(289,'','ba57a6ee-9320-42b3-a363-4516650068fb',0,'http://localhost:3005/uploads/soal-CIFT/12-page/e1.png','2026-11-19 03:49:42.783554'),
(290,'','6de1658b-04dc-4426-8560-bbf5a868de91',1,'http://localhost:3005/uploads/soal-CIFT/12-page/a2.png','2026-11-19 03:49:42.786312'),
(291,'','6de1658b-04dc-4426-8560-bbf5a868de91',0,'http://localhost:3005/uploads/soal-CIFT/12-page/b2.png','2026-11-19 03:49:42.787569'),
(292,'','6de1658b-04dc-4426-8560-bbf5a868de91',0,'http://localhost:3005/uploads/soal-CIFT/12-page/c2.png','2026-11-19 03:49:42.788742'),
(293,'','6de1658b-04dc-4426-8560-bbf5a868de91',0,'http://localhost:3005/uploads/soal-CIFT/12-page/d2.png','2026-11-19 03:49:42.789985'),
(294,'','6de1658b-04dc-4426-8560-bbf5a868de91',0,'http://localhost:3005/uploads/soal-CIFT/12-page/e2.png','2026-11-19 03:49:42.791182'),
(295,'','72b884af-4fd9-47c4-8610-158a858cd62c',0,'http://localhost:3005/uploads/soal-CIFT/12-page/a3.png','2026-11-19 03:49:42.793625'),
(296,'','72b884af-4fd9-47c4-8610-158a858cd62c',0,'http://localhost:3005/uploads/soal-CIFT/12-page/b3.png','2026-11-19 03:49:42.794816'),
(297,'','72b884af-4fd9-47c4-8610-158a858cd62c',0,'http://localhost:3005/uploads/soal-CIFT/12-page/c3.png','2026-11-19 03:49:42.796063'),
(298,'','72b884af-4fd9-47c4-8610-158a858cd62c',1,'http://localhost:3005/uploads/soal-CIFT/12-page/d3.png','2026-11-19 03:49:42.797353'),
(299,'','72b884af-4fd9-47c4-8610-158a858cd62c',0,'http://localhost:3005/uploads/soal-CIFT/12-page/e3.png','2026-11-19 03:49:42.798667'),
(300,'','4fb7499a-20cc-403d-a8be-421e6ee64c3c',0,'http://localhost:3005/uploads/soal-CIFT/12-page/a4.png','2026-11-19 03:49:42.801167'),
(301,'','4fb7499a-20cc-403d-a8be-421e6ee64c3c',0,'http://localhost:3005/uploads/soal-CIFT/12-page/b4.png','2026-11-19 03:49:42.802426'),
(302,'','4fb7499a-20cc-403d-a8be-421e6ee64c3c',0,'http://localhost:3005/uploads/soal-CIFT/12-page/c4.png','2026-11-19 03:49:42.803692'),
(303,'','4fb7499a-20cc-403d-a8be-421e6ee64c3c',1,'http://localhost:3005/uploads/soal-CIFT/12-page/d4.png','2026-11-19 03:49:42.804945'),
(304,'','4fb7499a-20cc-403d-a8be-421e6ee64c3c',0,'http://localhost:3005/uploads/soal-CIFT/12-page/e4.png','2026-11-19 03:49:42.806229'),
(305,'','404e4898-962c-4dd6-a9be-b3744939b4e8',1,'http://localhost:3005/uploads/soal-CIFT/12-page/a5.png','2026-11-19 03:49:42.808732'),
(306,'','404e4898-962c-4dd6-a9be-b3744939b4e8',0,'http://localhost:3005/uploads/soal-CIFT/12-page/b5.png','2026-11-19 03:49:42.809996'),
(307,'','404e4898-962c-4dd6-a9be-b3744939b4e8',0,'http://localhost:3005/uploads/soal-CIFT/12-page/c5.png','2026-11-19 03:49:42.811257'),
(308,'','404e4898-962c-4dd6-a9be-b3744939b4e8',0,'http://localhost:3005/uploads/soal-CIFT/12-page/d5.png','2026-11-19 03:49:42.812493'),
(309,'','404e4898-962c-4dd6-a9be-b3744939b4e8',0,'http://localhost:3005/uploads/soal-CIFT/12-page/e5.png','2026-11-19 03:49:42.813710'),
(310,'','ee710d22-38dd-4aa6-81a4-321ef4ad5ffd',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/a1.png','2026-11-19 03:49:42.817336'),
(311,'','ee710d22-38dd-4aa6-81a4-321ef4ad5ffd',1,'http://localhost:3005/uploads/soal-CIFT/Last-page/b1.png','2026-11-19 03:49:42.818773'),
(312,'','ee710d22-38dd-4aa6-81a4-321ef4ad5ffd',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/c1.png','2026-11-19 03:49:42.820209'),
(313,'','ee710d22-38dd-4aa6-81a4-321ef4ad5ffd',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/d1.png','2026-11-19 03:49:42.821655'),
(314,'','ee710d22-38dd-4aa6-81a4-321ef4ad5ffd',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/e1.png','2026-11-19 03:49:42.823112'),
(315,'','281e1fda-e1da-44a1-9ffe-0cec0f1f032a',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/a2.png','2026-11-19 03:49:42.825825'),
(316,'','281e1fda-e1da-44a1-9ffe-0cec0f1f032a',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/b2.png','2026-11-19 03:49:42.827079'),
(317,'','281e1fda-e1da-44a1-9ffe-0cec0f1f032a',1,'http://localhost:3005/uploads/soal-CIFT/Last-page/c2.png','2026-11-19 03:49:42.828329'),
(318,'','281e1fda-e1da-44a1-9ffe-0cec0f1f032a',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/d2.png','2026-11-19 03:49:42.829639'),
(319,'','281e1fda-e1da-44a1-9ffe-0cec0f1f032a',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/e2.png','2026-11-19 03:49:42.830845'),
(320,'','af0ea1a9-d66a-44d2-9a30-318777b32b05',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/a3.png','2026-11-19 03:49:42.833438'),
(321,'','af0ea1a9-d66a-44d2-9a30-318777b32b05',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/b3.png','2026-11-19 03:49:42.834706'),
(322,'','af0ea1a9-d66a-44d2-9a30-318777b32b05',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/c3.png','2026-11-19 03:49:42.835892'),
(323,'','af0ea1a9-d66a-44d2-9a30-318777b32b05',1,'http://localhost:3005/uploads/soal-CIFT/Last-page/d3.png','2026-11-19 03:49:42.837201'),
(324,'','af0ea1a9-d66a-44d2-9a30-318777b32b05',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/e3.png','2026-11-19 03:49:42.838483'),
(325,'','92b63413-839a-4d9d-806d-10408acea26d',1,'http://localhost:3005/uploads/soal-CIFT/Last-page/a4.png','2026-11-19 03:49:42.841063'),
(326,'','92b63413-839a-4d9d-806d-10408acea26d',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/b4.png','2026-11-19 03:49:42.842331'),
(327,'','92b63413-839a-4d9d-806d-10408acea26d',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/c4.png','2026-11-19 03:49:42.843594'),
(328,'','92b63413-839a-4d9d-806d-10408acea26d',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/d4.png','2026-11-19 03:49:42.844803'),
(329,'','92b63413-839a-4d9d-806d-10408acea26d',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/e4.png','2026-11-19 03:49:42.845969'),
(330,'','47cda690-1b5a-4531-92a1-d01e041ff190',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/a5.png','2026-11-19 03:49:42.848537'),
(331,'','47cda690-1b5a-4531-92a1-d01e041ff190',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/b5.png','2026-11-19 03:49:42.849814'),
(332,'','47cda690-1b5a-4531-92a1-d01e041ff190',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/c5.png','2026-11-19 03:49:42.851058'),
(333,'','47cda690-1b5a-4531-92a1-d01e041ff190',1,'http://localhost:3005/uploads/soal-CIFT/Last-page/d5.png','2026-11-19 03:49:42.852341'),
(334,'','47cda690-1b5a-4531-92a1-d01e041ff190',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/e5.png','2026-11-19 03:49:42.853639'),
(335,'Saya orang optimis','8820ed96-4237-4b76-b1f7-04a6ba57ee33',1,NULL,'2026-11-19 03:49:45.617707'),
(336,'Saya orang pesimis','8820ed96-4237-4b76-b1f7-04a6ba57ee33',0,NULL,'2026-11-19 03:49:45.619309'),
(337,'Saya seorang pekerja keras','6a507ee3-dbc1-4eeb-80db-9ff27e7b1022',1,NULL,'2026-11-19 03:49:45.623903'),
(338,'Saya tidak suka uring - uringan','6a507ee3-dbc1-4eeb-80db-9ff27e7b1022',0,NULL,'2026-11-19 03:49:45.626420'),
(339,'Saya suka menghasilkan pekerjaan yang lebih baik daripada orang lain','3a2e45dd-489c-41fa-b62b-43613212c92a',1,NULL,'2026-11-19 03:49:45.629827'),
(340,'Saya akan tetap menangani suatu pekerjaan sampai selesai.','3a2e45dd-489c-41fa-b62b-43613212c92a',0,NULL,'2026-11-19 03:49:45.631352'),
(341,'Saya suka menunjukan pada orang lain cara melakukan sesuatu','b3c11233-da27-46a2-831a-12805a34480d',1,NULL,'2026-11-19 03:49:45.634192'),
(342,'Saya ingin berusaha sebaik mungkin','b3c11233-da27-46a2-831a-12805a34480d',0,NULL,'2026-11-19 03:49:45.635663'),
(343,'Saya suka melucu','aefd2ea4-1a06-4e4b-8cb0-ba4d5750e7e5',1,NULL,'2026-11-19 03:49:45.638751'),
(344,'Saya senang memberitahu orang lain hal-hal yang harus dikerjakan.','aefd2ea4-1a06-4e4b-8cb0-ba4d5750e7e5',0,NULL,'2026-11-19 03:49:45.640073'),
(345,'Saya suka bergabung dengan kelompok','fd104ff7-1ca0-499e-8757-c3c204bd6b51',1,NULL,'2026-11-19 03:49:45.642716'),
(346,'Saya senang diperhatikan oleh kelompok','fd104ff7-1ca0-499e-8757-c3c204bd6b51',0,NULL,'2026-11-19 03:49:45.643908'),
(347,'Saya suka menjalin hubungan pribadi yang akrab','7010d43b-e937-4543-9748-fc999d08abdb',1,NULL,'2026-11-19 03:49:45.646451'),
(348,'Saya suka berteman dengan kelompok','7010d43b-e937-4543-9748-fc999d08abdb',0,NULL,'2026-11-19 03:49:45.647809'),
(349,'Saya dapat cepat berubah jika merasa perlu','4d4c33b4-a637-40ea-8a71-4281dc49621f',1,NULL,'2026-11-19 03:49:45.650605'),
(350,'Saya suka berusaha menjalin hubungan pribadi yang akrab','4d4c33b4-a637-40ea-8a71-4281dc49621f',0,NULL,'2026-11-19 03:49:45.651911'),
(351,'Saya suka menyerang kembali jika benar-benar disakiti','015c45f9-fb4d-433f-8b5c-6ad04be71785',1,NULL,'2026-11-19 03:49:45.654755'),
(352,'Saya suka melakukan hal-hal yang baru dan berbeda','015c45f9-fb4d-433f-8b5c-6ad04be71785',0,NULL,'2026-11-19 03:49:45.656037'),
(353,'Saya ingin agar atasan saya menyukai saya','7bbd23b1-615d-4b43-b862-10bef8734195',1,NULL,'2026-11-19 03:49:45.659343'),
(354,'Saya suka menegur orang lain jika mereka melakukan kesalahan','7bbd23b1-615d-4b43-b862-10bef8734195',0,NULL,'2026-11-19 03:49:45.660589'),
(355,'Saya ska mengikuti petunjuk-petunjuk yang diberikan pada saya','b1a78fa0-1535-4468-a773-7d026ae02b4d',1,NULL,'2026-11-19 03:49:45.663169'),
(356,'Saya suka menyenangkan orang-orang yang menjadi atasan saya','b1a78fa0-1535-4468-a773-7d026ae02b4d',0,NULL,'2026-11-19 03:49:45.664506'),
(357,'Saya berusaha keras sekali','4e46ff3d-24fe-4bb6-9975-246041263321',1,NULL,'2026-11-19 03:49:45.668521'),
(358,'Saya seorang yang teratur. Saya meletakan segala sesuatu pada tempatnya','4e46ff3d-24fe-4bb6-9975-246041263321',0,NULL,'2026-11-19 03:49:45.669786'),
(359,'Saya dapat membuat orang lain melakukan apa yang saya inginkan','42eddbc0-c9c9-4118-85a9-2afe38592064',1,NULL,'2026-11-19 03:49:45.672443'),
(360,'Saya tidak mudah marah','42eddbc0-c9c9-4118-85a9-2afe38592064',0,NULL,'2026-11-19 03:49:45.673794'),
(361,'Saya suka memberitahu kelompok, hal-hal yang harus mereka kerjakan','f65c1cec-4c83-4030-81a9-b36630919e88',1,NULL,'2026-11-19 03:49:45.676517'),
(362,'Saya selalu bertahan pada suatu pekerjaan sampai selesai','f65c1cec-4c83-4030-81a9-b36630919e88',0,NULL,'2026-11-19 03:49:45.677769'),
(363,'Saya ingin menjadi orang yang penuh gairah dan menarik','1cab3c6d-2de1-469a-b73c-85bc5e316c3e',1,NULL,'2026-11-19 03:49:45.681366'),
(364,'Saya ingin menjadi orang yang sangat berhasil','1cab3c6d-2de1-469a-b73c-85bc5e316c3e',0,NULL,'2026-11-19 03:49:45.682604'),
(365,'Saya ingin menjadi bagian dalam kelompok','fdc84ad2-71ed-4a4c-a356-5cefd5012561',1,NULL,'2026-11-19 03:49:45.685250'),
(366,'Saya suka membantu orang lain mengambil keputusan','fdc84ad2-71ed-4a4c-a356-5cefd5012561',0,NULL,'2026-11-19 03:49:45.686529'),
(367,'Saya cemas bila seseorang tidak menyukai saya','335d8f5a-020a-47eb-8e28-dd53debae7e8',1,NULL,'2026-11-19 03:49:45.689220'),
(368,'Saya ingin agar orang lain memperhatikan saya','335d8f5a-020a-47eb-8e28-dd53debae7e8',0,NULL,'2026-11-19 03:49:45.690502'),
(369,'Saya suka mencoba hal-hal baru','4515ae4e-4797-4bbd-b7d7-4f226911c27d',1,NULL,'2026-11-19 03:49:45.693267'),
(370,'Saya lebih suka bekerja bersama orang lain daripada sendiri','4515ae4e-4797-4bbd-b7d7-4f226911c27d',0,NULL,'2026-11-19 03:49:45.694564'),
(371,'Kadang-kadang saya menyalahkan orang lain jika ada yang tidak beres','67654ca3-b500-4fc6-9e78-036660126838',1,NULL,'2026-11-19 03:49:45.698140'),
(372,'Saya merasa terganggu jika seseorang tidak menyukai saya','67654ca3-b500-4fc6-9e78-036660126838',0,NULL,'2026-11-19 03:49:45.699475'),
(373,'Saya suka menyenangkan orang yang menjadi atasan saya','773a6621-a9b4-4386-97a7-0e6d6d03bffe',1,NULL,'2026-11-19 03:49:45.702338'),
(374,'Saya senang mencoba pekerjaan yang baru dan berbeda','773a6621-a9b4-4386-97a7-0e6d6d03bffe',0,NULL,'2026-11-19 03:49:45.703711'),
(375,'Saya menyukai petunjuk-petunjuk terperinci untuk melaksanakan tugas','ae2aa88e-0a5f-4c72-8177-f59f068d21a9',1,NULL,'2026-11-19 03:49:45.706346'),
(376,'Saya suka memberitahu orang lain apabila mereka menjengkelkan','ae2aa88e-0a5f-4c72-8177-f59f068d21a9',0,NULL,'2026-11-19 03:49:45.707623'),
(377,'Saya selalu berusaha keras','95e3bcc1-f427-45c2-b5d1-6de9b3dd04de',1,NULL,'2026-11-19 03:49:45.711757'),
(378,'Saya selalu melaksanakan setiap langkah dengan sangat hati-hati','95e3bcc1-f427-45c2-b5d1-6de9b3dd04de',0,NULL,'2026-11-19 03:49:45.713076'),
(379,'Saya seorang pemimpin yang baik','e7b7d9ef-517c-4bf2-87b8-1f0c7be4b845',1,NULL,'2026-11-19 03:49:45.715813'),
(380,'Saya menata pekerjaan dengan baik','e7b7d9ef-517c-4bf2-87b8-1f0c7be4b845',0,NULL,'2026-11-19 03:49:45.717185'),
(381,'Saya mudah marah','97de849a-4163-43e3-96f6-8a320f8fb018',1,NULL,'2026-11-19 03:49:45.719834'),
(382,'Saya lambat dalam membuat keputusan','97de849a-4163-43e3-96f6-8a320f8fb018',0,NULL,'2026-11-19 03:49:45.721056'),
(383,'Saya suka mengerjakan beberapa tugas pada saat yang bersamaan','9c04ba82-814b-4c4c-8040-d54711cc189e',1,NULL,'2026-11-19 03:49:45.723562'),
(384,'Bila berada dalam satu kelompok, saya suka berdiam diri','9c04ba82-814b-4c4c-8040-d54711cc189e',0,NULL,'2026-11-19 03:49:45.724761'),
(385,'Saya senang sekali bila diundang','60746cb2-8968-4cb4-a52d-bbdf0ab4d47f',1,NULL,'2026-11-19 03:49:45.727228'),
(386,'Saya ingin melakukan sesuatu lebih baik dari orang lain','60746cb2-8968-4cb4-a52d-bbdf0ab4d47f',0,NULL,'2026-11-19 03:49:45.728538'),
(387,'Saya suka menjalin hubungan pribadi yang akrab','bd3368ba-73cf-4fb5-a38a-35428c548301',1,NULL,'2026-11-19 03:49:45.731007'),
(388,'Saya suka memberikan nasehat pada orang lain','bd3368ba-73cf-4fb5-a38a-35428c548301',0,NULL,'2026-11-19 03:49:45.732388'),
(389,'Saya suka melakukan hal-hal baru dan berbeda','9c2614ab-0df0-49a4-b71a-a39a2a3bb86f',1,NULL,'2026-11-19 03:49:45.735189'),
(390,'Saya suka menceritakan bagaimana saya berhasil dalam melakukan sesuatu','9c2614ab-0df0-49a4-b71a-a39a2a3bb86f',0,NULL,'2026-11-19 03:49:45.736465'),
(391,'Apabila pendapat saya benar, saya suka mempertahankannya','38be7d78-a364-41db-9b92-aec59b142162',1,NULL,'2026-11-19 03:49:45.740297'),
(392,'Saya ingin menjadi bagian dalam kelompok','38be7d78-a364-41db-9b92-aec59b142162',0,NULL,'2026-11-19 03:49:45.742564'),
(393,'Saya tidak mau berbeda dari orang lain','9b2f3999-f0db-4d21-a8ca-399cb48ad763',1,NULL,'2026-11-19 03:49:45.745334'),
(394,'Saya berusaha akrab dengan orang lain','9b2f3999-f0db-4d21-a8ca-399cb48ad763',0,NULL,'2026-11-19 03:49:45.746769'),
(395,'Saya senang diberitahu bagaimana melakukan suatu pekerjaan','5d17004b-96d7-482f-be61-e4ae47e4b78f',1,NULL,'2026-11-19 03:49:45.749549'),
(396,'Saya mudah bosan','5d17004b-96d7-482f-be61-e4ae47e4b78f',0,NULL,'2026-11-19 03:49:45.750912'),
(397,'Saya bekerja keras','e8ab4f0e-80e9-4179-988c-34aa8982bc78',1,NULL,'2026-11-19 03:49:45.755025'),
(398,'Saya banyak berpikir dan membuat rencana','e8ab4f0e-80e9-4179-988c-34aa8982bc78',0,NULL,'2026-11-19 03:49:45.756374'),
(399,'Saya memimpin kelompok','85c9e013-e47c-4169-8e85-5abe65604990',1,NULL,'2026-11-19 03:49:45.758895'),
(400,'Detail(hal-hal kecil) menarik buat saya','85c9e013-e47c-4169-8e85-5abe65604990',0,NULL,'2026-11-19 03:49:45.760066'),
(401,'Saya membuat keputusan dengan mudah dan cepat','331b73db-612a-4e54-a0f6-e6ede3f5d39d',1,NULL,'2026-11-19 03:49:45.762501'),
(402,'Saya menyimpan barang-barang dengan rapih dan teratur','331b73db-612a-4e54-a0f6-e6ede3f5d39d',0,NULL,'2026-11-19 03:49:45.763781'),
(403,'Saya membuat keputusan dengan mudah dan cepat','a9c2cf77-04b1-4b51-a3b7-9c8bcb8e50aa',1,NULL,'2026-11-19 03:49:45.766554'),
(404,'Saya jarang marah dan sedih','a9c2cf77-04b1-4b51-a3b7-9c8bcb8e50aa',0,NULL,'2026-11-19 03:49:45.767797'),
(405,'Saya ingin menjadi bagian dalam kelompok','94a71909-14a5-4688-9adb-9cb720b6815d',1,NULL,'2026-11-19 03:49:45.770484'),
(406,'Saya ingin melakukan hanya satu pekerjaan dalam satu waktu','94a71909-14a5-4688-9adb-9cb720b6815d',0,NULL,'2026-11-19 03:49:45.771694'),
(407,'Saya berusaha berteman secara akrab','82292898-7f36-4ac1-90e7-194d4a4896fa',1,NULL,'2026-11-19 03:49:45.774358'),
(408,'Saya berusaha sangat keras untuk menjadi yang terbaik','82292898-7f36-4ac1-90e7-194d4a4896fa',0,NULL,'2026-11-19 03:49:45.775694'),
(409,'Saya suka gaya terbaru dalam hal pakaian dan mobil','c201b2e0-bdb4-4958-8064-96a219b25b67',1,NULL,'2026-11-19 03:49:45.778256'),
(410,'Saya suka bertanggung jawab atas orang lain','c201b2e0-bdb4-4958-8064-96a219b25b67',0,NULL,'2026-11-19 03:49:45.779552'),
(411,'Saya senang berdebat','0b9ef0ff-167f-45a0-b00d-0a79789f9880',1,NULL,'2026-11-19 03:49:45.782089'),
(412,'Saya senang mendapat perhatian','0b9ef0ff-167f-45a0-b00d-0a79789f9880',0,NULL,'2026-11-19 03:49:45.783371'),
(413,'Saya suka menyenangkan orang yang menjadi atasan saya','6b4f432a-c665-45c0-8b7a-ea7819f67ebd',1,NULL,'2026-11-19 03:49:45.786005'),
(414,'Saya tertarik untuk menjadi bagian dalam kelompok','6b4f432a-c665-45c0-8b7a-ea7819f67ebd',0,NULL,'2026-11-19 03:49:45.787293'),
(415,'Saya suka mengikuti peraturan dengan hati-hati','6e41e750-4b48-4133-8323-eca4193e1a14',1,NULL,'2026-11-19 03:49:45.789773'),
(416,'Saya suka orang lain mengenal saya dengan baik','6e41e750-4b48-4133-8323-eca4193e1a14',0,NULL,'2026-11-19 03:49:45.790982'),
(417,'Saya berusaha keras sekali','8b6fb1f1-7984-4e1d-a229-9983e9ef3dfd',1,NULL,'2026-11-19 03:49:45.794707'),
(418,'Saya sangat marah','8b6fb1f1-7984-4e1d-a229-9983e9ef3dfd',0,NULL,'2026-11-19 03:49:45.795877'),
(419,'Orang lain berpendapat bahwa saya pemimpin yang baik','c4914c96-a870-4ddd-a44a-beae5dbbd0f5',1,NULL,'2026-11-19 03:49:45.798294'),
(420,'Saya berpikir hati-hati dan lama','c4914c96-a870-4ddd-a44a-beae5dbbd0f5',0,NULL,'2026-11-19 03:49:45.799456'),
(421,'Saya sering memanfaatkan kesempatan','8d4c9b7f-0747-46fa-a828-78f863da3edf',1,NULL,'2026-11-19 03:49:45.801832'),
(422,'Saya suka cerewet mengenai hal-hal yang kecil','8d4c9b7f-0747-46fa-a828-78f863da3edf',0,NULL,'2026-11-19 03:49:45.803178'),
(423,'Orang lain berpendapat bahwa saya bekerja cepat','d7995090-9308-4291-bf18-78517dfe3758',1,NULL,'2026-11-19 03:49:45.805767'),
(424,'Orang lain berpendapat bahwa saya menyimpan segala sesuatu secara teratur dan rapi','d7995090-9308-4291-bf18-78517dfe3758',0,NULL,'2026-11-19 03:49:45.807020'),
(425,'Saya meenyukai permainan dan olah raga','2056c07f-10f4-4eda-98cb-6fea2e47b9c3',1,NULL,'2026-11-19 03:49:45.809545'),
(426,'Saya sangat menyenangkan','2056c07f-10f4-4eda-98cb-6fea2e47b9c3',0,NULL,'2026-11-19 03:49:45.810754'),
(427,'Saya senang bila orang lain bersikap akrab dan ramah','bb6f0077-ebdb-414e-884a-e18751333d76',1,NULL,'2026-11-19 03:49:45.813264'),
(428,'Saya selalu berusaha menyelesaikan yang telah saya mulai','bb6f0077-ebdb-414e-884a-e18751333d76',0,NULL,'2026-11-19 03:49:45.814447'),
(429,'Saya suka bereksperimen dan mencoba hal-hal baru','fb72a784-3faf-4fdc-b0c8-1206c9c94a0f',1,NULL,'2026-11-19 03:49:45.817016'),
(430,'saya suka melaksanakan pekerjaan sulit dengan baik','fb72a784-3faf-4fdc-b0c8-1206c9c94a0f',0,NULL,'2026-11-19 03:49:45.818253'),
(431,'Saya suka diperlakukan secara adil','7706b48e-6927-4c36-97b2-fd8a9a4c9d05',1,NULL,'2026-11-19 03:49:45.820892'),
(432,'Saya suka memberitahu orang lain cara mengerjakan sesuatu','7706b48e-6927-4c36-97b2-fd8a9a4c9d05',0,NULL,'2026-11-19 03:49:45.822204'),
(433,'Saya melakukan hal-hal yang diharapkan dari saya','e6379842-1781-4611-a2d0-35c64a2a087d',1,NULL,'2026-11-19 03:49:45.824803'),
(434,'Saya suka mendapat peratian','e6379842-1781-4611-a2d0-35c64a2a087d',0,NULL,'2026-11-19 03:49:45.826069'),
(435,'Saya suka petunjuk-petunjuk terperinci untuk melaksanakan sautu tugas','a892b027-c387-41ad-bf25-b40c6cf2b925',1,NULL,'2026-11-19 03:49:45.828483'),
(436,'Sayang senang berada bersama orang lain','a892b027-c387-41ad-bf25-b40c6cf2b925',0,NULL,'2026-11-19 03:49:45.829673'),
(437,'Saya selalu berusaha melakukan pekerjaan secara sempurna','598efbfa-f4d5-4c62-9fa0-3f8fcb64d703',1,NULL,'2026-11-19 03:49:45.833474'),
(438,'Orang mengatakan bahwa saya hampir tidak pernah lelah','598efbfa-f4d5-4c62-9fa0-3f8fcb64d703',0,NULL,'2026-11-19 03:49:45.834729'),
(439,'Saya tipe seorang pemimpin','ecf9bc12-7312-4ff1-93f0-69efe78f9ad2',1,NULL,'2026-11-19 03:49:45.837406'),
(440,'Saya mudah berteman','ecf9bc12-7312-4ff1-93f0-69efe78f9ad2',0,NULL,'2026-11-19 03:49:45.838627'),
(441,'Saya memanfaatkan kesempatan','c7a62e81-d946-4692-b720-ac9b357be6e6',1,NULL,'2026-11-19 03:49:45.841083'),
(442,'Saya banyak sekali berpikir','c7a62e81-d946-4692-b720-ac9b357be6e6',0,NULL,'2026-11-19 03:49:45.842286'),
(443,'Saya bekerja dengan tempo yang cepat dan mantap','545dce6f-3087-474c-9f9b-9a0e965e835f',1,NULL,'2026-11-19 03:49:45.844768'),
(444,'Saya senang menangani pekerjaan detail','545dce6f-3087-474c-9f9b-9a0e965e835f',0,NULL,'2026-11-19 03:49:45.846046'),
(445,'Saya memiliki banyak tenaga untuk permainan dan olah raga','f8c4a0c2-56e0-4e2f-abb0-124ed8411be0',1,NULL,'2026-11-19 03:49:45.848425'),
(446,'Saya menyimpan segala sesuatu secara rapi dan teratur','f8c4a0c2-56e0-4e2f-abb0-124ed8411be0',0,NULL,'2026-11-19 03:49:45.849610'),
(447,'Saya bergaul dengan semua orang','d2d53982-11f2-4511-815c-f67afd54d42c',1,NULL,'2026-11-19 03:49:45.852045'),
(448,'Saya berwatak tenang','d2d53982-11f2-4511-815c-f67afd54d42c',0,NULL,'2026-11-19 03:49:45.853248'),
(449,'saya ingin bertemu orang-orang baru dan melakukan hal-hal baru','87eab9b0-13dc-4e74-8923-4b894fe2ee01',1,NULL,'2026-11-19 03:49:45.855713'),
(450,'Saya selalu ingin  menyelesaikan pekerjaan yang telah saya mulai','87eab9b0-13dc-4e74-8923-4b894fe2ee01',0,NULL,'2026-11-19 03:49:45.856863'),
(451,'Saya biasanya suka mempertahankan keyakinan saya','4f3ddae3-8f34-4d4a-8eb2-eeb7e45987d6',1,NULL,'2026-11-19 03:49:45.859428'),
(452,'Saya biasanya suka bekerja keras','4f3ddae3-8f34-4d4a-8eb2-eeb7e45987d6',0,NULL,'2026-11-19 03:49:45.860646'),
(453,'Saya menyukai saran-saran dari orang-orang yang saya kagumi','21eda41c-b47d-48ff-b8ba-652a8c89bac0',1,NULL,'2026-11-19 03:49:45.863207'),
(454,'Saya suka bertanggung jawab terhadap orang lain','21eda41c-b47d-48ff-b8ba-652a8c89bac0',0,NULL,'2026-11-19 03:49:45.864410'),
(455,'Saya membiarkan orang lain mempengaruhi diri saya secara kuat','c2f681bc-541f-4b73-a338-3e907913bde9',1,NULL,'2026-11-19 03:49:45.866835'),
(456,'Saya suka mendapat banyak perhatian','c2f681bc-541f-4b73-a338-3e907913bde9',0,NULL,'2026-11-19 03:49:45.868086'),
(457,'Saya biasanya bekerja keras sekali','ca88a2fa-08c0-4a2b-9c01-ca9b205b431f',1,NULL,'2026-11-19 03:49:45.871827'),
(458,'Saya biasanya bekerja cepat','ca88a2fa-08c0-4a2b-9c01-ca9b205b431f',0,NULL,'2026-11-19 03:49:45.873081'),
(459,'Apabila saya berbicara, kelompok menyimak','c0e41d60-0e59-4260-9e04-618f133f70b8',1,NULL,'2026-11-19 03:49:45.875674'),
(460,'Saya terampil menggunakan peralatan','c0e41d60-0e59-4260-9e04-618f133f70b8',0,NULL,'2026-11-19 03:49:45.876852'),
(461,'Saya lambat dalam berteman','d6c4de23-3a7c-4eb4-b8ae-066c1cd0c5d3',1,NULL,'2026-11-19 03:49:45.879416'),
(462,'Saya lambat dalam mengambil keputusan','d6c4de23-3a7c-4eb4-b8ae-066c1cd0c5d3',0,NULL,'2026-11-19 03:49:45.880697'),
(463,'Saya biasanya makan dengan cepat','e14de3a3-4485-4433-ab35-52ba01eb8301',1,NULL,'2026-11-19 03:49:45.883093'),
(464,'Saya senang membaca','e14de3a3-4485-4433-ab35-52ba01eb8301',0,NULL,'2026-11-19 03:49:45.884294'),
(465,'Saya menyukai pekerjaan yang membuat saya banyak bergerak','8cb18ebd-7b41-47ad-82f4-177ea4a0a627',1,NULL,'2026-11-19 03:49:45.886696'),
(466,'Saya menyukai pekerjaan yang harus saya kerjakan secara hati-hati','8cb18ebd-7b41-47ad-82f4-177ea4a0a627',0,NULL,'2026-11-19 03:49:45.887897'),
(467,'Saya berteman dengan sebanyak mungkin orang','3c6d8d41-0df8-4805-89d2-bdfe419af507',1,NULL,'2026-11-19 03:49:45.890410'),
(468,'Saya dapat menemukan  sesuatu yang telah saya sisihkan','3c6d8d41-0df8-4805-89d2-bdfe419af507',0,NULL,'2026-11-19 03:49:45.891762'),
(469,'Saya merencana jauh di muka','b103a473-cb0b-4995-a14c-cf8a246a5a65',1,NULL,'2026-11-19 03:49:45.894329'),
(470,'Saya selalu menyenangkan','b103a473-cb0b-4995-a14c-cf8a246a5a65',0,NULL,'2026-11-19 03:49:45.895753'),
(471,'Saya sangat bangga akan nama baik saya','551fb8e0-0861-4558-baa1-4c52120c87e6',1,NULL,'2026-11-19 03:49:45.898384'),
(472,'Saya tetap menangani suatu permasalahan sampai terpecahkan','551fb8e0-0861-4558-baa1-4c52120c87e6',0,NULL,'2026-11-19 03:49:45.899869'),
(473,'Saya suka  menyenangkan orang-orang yang saya kagumi','7bc8a387-5e8c-4a40-9a6f-23fe040e2475',1,NULL,'2026-11-19 03:49:45.902613'),
(474,'Saya ingin berhasil','7bc8a387-5e8c-4a40-9a6f-23fe040e2475',0,NULL,'2026-11-19 03:49:45.903876'),
(475,'Saya suka orang-orang lain membuat keputusan-keputusan untuk kelompok','31bf53f8-d5e6-4528-9d55-13a1e2cf15bc',1,NULL,'2026-11-19 03:49:45.907813'),
(476,'Saya suka membuat keputusan-keputusan untuk kelompok','31bf53f8-d5e6-4528-9d55-13a1e2cf15bc',0,NULL,'2026-11-19 03:49:45.909187'),
(477,'Saya selalu berusaha sangat keras','ff798383-99fa-4ebf-bb79-97e0d903b58d',1,NULL,'2026-11-19 03:49:45.913055'),
(478,'Saya membuat keputusan secara mudah dan cepat','ff798383-99fa-4ebf-bb79-97e0d903b58d',0,NULL,'2026-11-19 03:49:45.914403'),
(479,'Kelompok biasanya melaksanakan keinginan saya','78a2ab12-381c-4b30-baa8-13df583c152d',1,NULL,'2026-11-19 03:49:45.916825'),
(480,'Saya biasa tergesa-gesa','78a2ab12-381c-4b30-baa8-13df583c152d',0,NULL,'2026-11-19 03:49:45.918147'),
(481,'Saya sering merasa lelah','48cd5f3b-0d8d-40dc-9915-e4cd0299c8ee',1,NULL,'2026-11-19 03:49:45.920730'),
(482,'Saya lambat dalam membuat keputusan','48cd5f3b-0d8d-40dc-9915-e4cd0299c8ee',0,NULL,'2026-11-19 03:49:45.921940'),
(483,'saya bekerja cepat','43a72502-1e65-47cb-8bcc-34147445a2bd',1,NULL,'2026-11-19 03:49:45.924464'),
(484,'Saya mudah berteman','43a72502-1e65-47cb-8bcc-34147445a2bd',0,NULL,'2026-11-19 03:49:45.925720'),
(485,'Saya biasanya bersemangat atau bergairah','92184f6c-2d53-4c53-aa0e-8ad3c6ac3776',1,NULL,'2026-11-19 03:49:45.928137'),
(486,'Saya menggunakan banyak waktu untuk berpikir','92184f6c-2d53-4c53-aa0e-8ad3c6ac3776',0,NULL,'2026-11-19 03:49:45.929416'),
(487,'Saya sangat ramah terhadap orang lain','bf139e45-f05f-4898-a9ee-b6841a79f1fb',1,NULL,'2026-11-19 03:49:45.932388'),
(488,'Saya menyukai pekerjaan yang menuntut ketelitian','bf139e45-f05f-4898-a9ee-b6841a79f1fb',0,NULL,'2026-11-19 03:49:45.933686'),
(489,'Saya banyak berpikir dan merencana','e05e10d4-3f9c-4827-9d53-84c262764f3c',1,NULL,'2026-11-19 03:49:45.936343'),
(490,'Saya menyimpan segala sesuatu pada tempatnya','e05e10d4-3f9c-4827-9d53-84c262764f3c',0,NULL,'2026-11-19 03:49:45.937576'),
(491,'Saya menyukai pekerjaan yang menuntut hal-hal yang memadai','33c530f2-b325-47c7-ae55-02e2799fd6a5',1,NULL,'2026-11-19 03:49:45.939915'),
(492,'Saya tidak cepat marah','33c530f2-b325-47c7-ae55-02e2799fd6a5',0,NULL,'2026-11-19 03:49:45.941211'),
(493,'Saya suka mengikuti orang-orang yang saya kagumi','207d4442-e6aa-424f-9cff-2f13e310f37d',1,NULL,'2026-11-19 03:49:45.943783'),
(494,'Saya selalu menyelesaikan pekerjaan yang telah saya mulai','207d4442-e6aa-424f-9cff-2f13e310f37d',0,NULL,'2026-11-19 03:49:45.944934'),
(495,'Saya menyukai petunjuk-petunjuk yang jelas','d025daa6-dcf5-4580-a027-b965a6ba4756',1,NULL,'2026-11-19 03:49:45.947491'),
(496,'Saya suka bekerja keras','d025daa6-dcf5-4580-a027-b965a6ba4756',0,NULL,'2026-11-19 03:49:45.948785'),
(497,'Saya mengejar hal-hal yang menjadi keinginan saya','abced56d-fc0b-4248-84e6-cf579f8c1d12',1,NULL,'2026-11-19 03:49:45.952540'),
(498,'Saya seorang pemimpin yang baik','abced56d-fc0b-4248-84e6-cf579f8c1d12',0,NULL,'2026-11-19 03:49:45.953790'),
(499,'Saya membuat orang lain bekerja keras','d21a4743-ed73-4800-8311-f392d6e6a113',1,NULL,'2026-11-19 03:49:45.956250'),
(500,'Saya suka bersenang-senang','d21a4743-ed73-4800-8311-f392d6e6a113',0,NULL,'2026-11-19 03:49:45.957527'),
(501,'Saya membuat keputusan dengan cepat','fa4088dd-64b7-4991-8834-d13463988fa3',1,NULL,'2026-11-19 03:49:45.959973'),
(502,'Saya berbicara cepat','fa4088dd-64b7-4991-8834-d13463988fa3',0,NULL,'2026-11-19 03:49:45.961141'),
(503,'Saya biasanya bekerja secara tergesa-gesa','6f77220b-3bac-46ae-91c4-bd423c6da558',1,NULL,'2026-11-19 03:49:45.963697'),
(504,'Saya berolahraga secara teratur','6f77220b-3bac-46ae-91c4-bd423c6da558',0,NULL,'2026-11-19 03:49:45.964866'),
(505,'Saya tidak suka betemu orang-orang lain','2f26a5c5-a091-462a-ac3a-e175faf9a22c',1,NULL,'2026-11-19 03:49:45.967255'),
(506,'Saya cepat lelah','2f26a5c5-a091-462a-ac3a-e175faf9a22c',0,NULL,'2026-11-19 03:49:45.968424'),
(507,'Saya berteman dengan banyak orang sekali','e3598a77-99b0-4d2f-88ac-2c64814e673e',1,NULL,'2026-11-19 03:49:45.970791'),
(508,'Saya menggunakan banyak waktu untuk berpikir','e3598a77-99b0-4d2f-88ac-2c64814e673e',0,NULL,'2026-11-19 03:49:45.971952'),
(509,'Saya suka bekerja dengan teori','87104f53-b907-4f17-9945-bb617ca6cf7e',1,NULL,'2026-11-19 03:49:45.974479'),
(510,'Saya suka melaksanakan pekerjaan detail','87104f53-b907-4f17-9945-bb617ca6cf7e',0,NULL,'2026-11-19 03:49:45.975732'),
(511,'Saya suka melaksanakan pekerjaan detail','76894a3a-ea08-4159-86e4-12edcf70b87c',1,NULL,'2026-11-19 03:49:45.978161'),
(512,'Saya suka mengatur pekerjaan saya','76894a3a-ea08-4159-86e4-12edcf70b87c',0,NULL,'2026-11-19 03:49:45.979440'),
(513,'Saya meletakan segala sesuatu pada tempatnya','eb99cc1a-bc98-4964-b0ac-7924fb12beee',1,NULL,'2026-11-19 03:49:45.982381'),
(514,'Saya selalu menyenangkan','eb99cc1a-bc98-4964-b0ac-7924fb12beee',0,NULL,'2026-11-19 03:49:45.983686'),
(515,'Saya senang diberitahu hal-hal yang harus saya kerjakan','786804e5-0a08-4159-967c-137027a2fb42',1,NULL,'2026-11-19 03:49:45.986229'),
(516,'Saya harus menyelesaikan apa yang telah saya mulai','786804e5-0a08-4159-967c-137027a2fb42',0,NULL,'2026-11-19 03:49:45.987472'),
(517,'','eb1767b5-4dbe-4cbc-9bab-8037ffcb55f0',0,'http://localhost:3005/uploads/soal-CIFT/1-page/o1.png','2026-11-19 03:52:37.407883'),
(518,'','eb1767b5-4dbe-4cbc-9bab-8037ffcb55f0',0,'http://localhost:3005/uploads/soal-CIFT/1-page/o2.png','2026-11-19 03:52:37.409457'),
(519,'','eb1767b5-4dbe-4cbc-9bab-8037ffcb55f0',0,'http://localhost:3005/uploads/soal-CIFT/1-page/o3.png','2026-11-19 03:52:37.411195'),
(520,'','eb1767b5-4dbe-4cbc-9bab-8037ffcb55f0',0,'http://localhost:3005/uploads/soal-CIFT/1-page/o4.png','2026-11-19 03:52:37.412791'),
(521,'','eb1767b5-4dbe-4cbc-9bab-8037ffcb55f0',0,'http://localhost:3005/uploads/soal-CIFT/1-page/o5.png','2026-11-19 03:52:37.414323'),
(522,'','6a7bef0c-4dc7-4f98-9679-b0fcbde966bc',0,'http://localhost:3005/uploads/soal-CIFT/1-page/a1.png','2026-11-19 03:52:37.417222'),
(523,'','6a7bef0c-4dc7-4f98-9679-b0fcbde966bc',0,'http://localhost:3005/uploads/soal-CIFT/1-page/b1.png','2026-11-19 03:52:37.418638'),
(524,'','6a7bef0c-4dc7-4f98-9679-b0fcbde966bc',0,'http://localhost:3005/uploads/soal-CIFT/1-page/c1.png','2026-11-19 03:52:37.420232'),
(525,'','6a7bef0c-4dc7-4f98-9679-b0fcbde966bc',0,'http://localhost:3005/uploads/soal-CIFT/1-page/d1.png','2026-11-19 03:52:37.422725'),
(526,'','6a7bef0c-4dc7-4f98-9679-b0fcbde966bc',0,'http://localhost:3005/uploads/soal-CIFT/1-page/e1.png','2026-11-19 03:52:37.424196'),
(527,'','5274a7c1-623c-46bc-8121-cab062a53558',0,'http://localhost:3005/uploads/soal-CIFT/1-page/a2.png','2026-11-19 03:52:37.427114'),
(528,'','5274a7c1-623c-46bc-8121-cab062a53558',0,'http://localhost:3005/uploads/soal-CIFT/1-page/b2.png','2026-11-19 03:52:37.428498'),
(529,'','5274a7c1-623c-46bc-8121-cab062a53558',0,'http://localhost:3005/uploads/soal-CIFT/1-page/c2.png','2026-11-19 03:52:37.429837'),
(530,'','5274a7c1-623c-46bc-8121-cab062a53558',0,'http://localhost:3005/uploads/soal-CIFT/1-page/d2.png','2026-11-19 03:52:37.431178'),
(531,'','5274a7c1-623c-46bc-8121-cab062a53558',0,'http://localhost:3005/uploads/soal-CIFT/1-page/e2.png','2026-11-19 03:52:37.432506'),
(532,'','2736e913-00fa-4033-b4fe-45df8c356a4c',0,'http://localhost:3005/uploads/soal-CIFT/2/a1.png','2026-11-19 03:52:37.436741'),
(533,'','2736e913-00fa-4033-b4fe-45df8c356a4c',1,'http://localhost:3005/uploads/soal-CIFT/2/b1.png','2026-11-19 03:52:37.438067'),
(534,'','2736e913-00fa-4033-b4fe-45df8c356a4c',0,'http://localhost:3005/uploads/soal-CIFT/2/c1.png','2026-11-19 03:52:37.439394'),
(535,'','2736e913-00fa-4033-b4fe-45df8c356a4c',0,'http://localhost:3005/uploads/soal-CIFT/2/d1.png','2026-11-19 03:52:37.440937'),
(536,'','2736e913-00fa-4033-b4fe-45df8c356a4c',0,'http://localhost:3005/uploads/soal-CIFT/2/e1.png','2026-11-19 03:52:37.442365'),
(537,'','2736e913-00fa-4033-b4fe-45df8c356a4c',0,'http://localhost:3005/uploads/soal-CIFT/2/a1.png','2026-11-19 03:52:37.443908'),
(538,'','cf98b954-936f-4897-a9b7-6d1120983ab8',0,'http://localhost:3005/uploads/soal-CIFT/2/a2.png','2026-11-19 03:52:37.447531'),
(539,'','cf98b954-936f-4897-a9b7-6d1120983ab8',0,'http://localhost:3005/uploads/soal-CIFT/2/b2.png','2026-11-19 03:52:37.449243'),
(540,'','cf98b954-936f-4897-a9b7-6d1120983ab8',1,'http://localhost:3005/uploads/soal-CIFT/2/c2.png','2026-11-19 03:52:37.450898'),
(541,'','cf98b954-936f-4897-a9b7-6d1120983ab8',0,'http://localhost:3005/uploads/soal-CIFT/2/d2.png','2026-11-19 03:52:37.452416'),
(542,'','cf98b954-936f-4897-a9b7-6d1120983ab8',0,'http://localhost:3005/uploads/soal-CIFT/2/e2.png','2026-11-19 03:52:37.453826'),
(543,'','cf98b954-936f-4897-a9b7-6d1120983ab8',0,'http://localhost:3005/uploads/soal-CIFT/2/f2.png','2026-11-19 03:52:37.455275'),
(544,'','56254e94-9ebd-4480-ada5-89cb8829c8fb',0,'http://localhost:3005/uploads/soal-CIFT/2/a3.png','2026-11-19 03:52:37.458026'),
(545,'','56254e94-9ebd-4480-ada5-89cb8829c8fb',1,'http://localhost:3005/uploads/soal-CIFT/2/b3.png','2026-11-19 03:52:37.459465'),
(546,'','56254e94-9ebd-4480-ada5-89cb8829c8fb',0,'http://localhost:3005/uploads/soal-CIFT/2/c3.png','2026-11-19 03:52:37.460771'),
(547,'','56254e94-9ebd-4480-ada5-89cb8829c8fb',0,'http://localhost:3005/uploads/soal-CIFT/2/d3.png','2026-11-19 03:52:37.462320'),
(548,'','56254e94-9ebd-4480-ada5-89cb8829c8fb',0,'http://localhost:3005/uploads/soal-CIFT/2/e3.png','2026-11-19 03:52:37.463682'),
(549,'','56254e94-9ebd-4480-ada5-89cb8829c8fb',0,'http://localhost:3005/uploads/soal-CIFT/2/f3.png','2026-11-19 03:52:37.464981'),
(550,'','b9665adf-3513-41e5-acaa-792512502e43',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a1.png','2026-11-19 03:52:37.467671'),
(551,'','b9665adf-3513-41e5-acaa-792512502e43',0,'http://localhost:3005/uploads/soal-CIFT/3-page/b1.png','2026-11-19 03:52:37.468965'),
(552,'','b9665adf-3513-41e5-acaa-792512502e43',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c1.png','2026-11-19 03:52:37.470445'),
(553,'','b9665adf-3513-41e5-acaa-792512502e43',1,'http://localhost:3005/uploads/soal-CIFT/3-page/d1.png','2026-11-19 03:52:37.471806'),
(554,'','b9665adf-3513-41e5-acaa-792512502e43',0,'http://localhost:3005/uploads/soal-CIFT/3-page/e1.png','2026-11-19 03:52:37.476372'),
(555,'','b9665adf-3513-41e5-acaa-792512502e43',0,'http://localhost:3005/uploads/soal-CIFT/3-page/f1.png','2026-11-19 03:52:37.478285'),
(556,'','bb9ebdca-7a9b-4331-9a98-66764d9cfe96',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a2.png','2026-11-19 03:52:37.481487'),
(557,'','bb9ebdca-7a9b-4331-9a98-66764d9cfe96',0,'http://localhost:3005/uploads/soal-CIFT/3-page/b2.png','2026-11-19 03:52:37.483156'),
(558,'','bb9ebdca-7a9b-4331-9a98-66764d9cfe96',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c2.png','2026-11-19 03:52:37.484708'),
(559,'','bb9ebdca-7a9b-4331-9a98-66764d9cfe96',0,'http://localhost:3005/uploads/soal-CIFT/3-page/d2.png','2026-11-19 03:52:37.486501'),
(560,'','bb9ebdca-7a9b-4331-9a98-66764d9cfe96',1,'http://localhost:3005/uploads/soal-CIFT/3-page/e2.png','2026-11-19 03:52:37.488154'),
(561,'','bb9ebdca-7a9b-4331-9a98-66764d9cfe96',0,'http://localhost:3005/uploads/soal-CIFT/3-page/f2.png','2026-11-19 03:52:37.489738'),
(562,'','d66d3bc7-585d-401d-8d10-d0de701dab91',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a3.png','2026-11-19 03:52:37.492819'),
(563,'','d66d3bc7-585d-401d-8d10-d0de701dab91',1,'http://localhost:3005/uploads/soal-CIFT/3-page/b3.png','2026-11-19 03:52:37.495559'),
(564,'','d66d3bc7-585d-401d-8d10-d0de701dab91',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c3.png','2026-11-19 03:52:37.497305'),
(565,'','d66d3bc7-585d-401d-8d10-d0de701dab91',0,'http://localhost:3005/uploads/soal-CIFT/3-page/d3.png','2026-11-19 03:52:37.498914'),
(566,'','d66d3bc7-585d-401d-8d10-d0de701dab91',0,'http://localhost:3005/uploads/soal-CIFT/3-page/e3.png','2026-11-19 03:52:37.500570'),
(567,'','d66d3bc7-585d-401d-8d10-d0de701dab91',0,'http://localhost:3005/uploads/soal-CIFT/3-page/f3.png','2026-11-19 03:52:37.502877'),
(568,'','ac56296d-1779-499f-b2f4-20119c9abf6f',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a4.png','2026-11-19 03:52:37.506201'),
(569,'','ac56296d-1779-499f-b2f4-20119c9abf6f',0,'http://localhost:3005/uploads/soal-CIFT/3-page/b4.png','2026-11-19 03:52:37.507793'),
(570,'','ac56296d-1779-499f-b2f4-20119c9abf6f',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c4.png','2026-11-19 03:52:37.509159'),
(571,'','ac56296d-1779-499f-b2f4-20119c9abf6f',1,'http://localhost:3005/uploads/soal-CIFT/3-page/d4.png','2026-11-19 03:52:37.510585'),
(572,'','ac56296d-1779-499f-b2f4-20119c9abf6f',0,'http://localhost:3005/uploads/soal-CIFT/3-page/e4.png','2026-11-19 03:52:37.512060'),
(573,'','ac56296d-1779-499f-b2f4-20119c9abf6f',0,'http://localhost:3005/uploads/soal-CIFT/3-page/f4.png','2026-11-19 03:52:37.513872'),
(574,'','0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a5.png','2026-11-19 03:52:37.517248'),
(575,'','0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b',1,'http://localhost:3005/uploads/soal-CIFT/3-page/b5.png','2026-11-19 03:52:37.518685'),
(576,'','0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c5.png','2026-11-19 03:52:37.520025'),
(577,'','0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b',0,'http://localhost:3005/uploads/soal-CIFT/3-page/d5.png','2026-11-19 03:52:37.522449'),
(578,'','0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b',0,'http://localhost:3005/uploads/soal-CIFT/3-page/e5.png','2026-11-19 03:52:37.523800'),
(579,'','0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b',0,'http://localhost:3005/uploads/soal-CIFT/3-page/f5.png','2026-11-19 03:52:37.525178'),
(580,'','c00679d0-4e67-402f-9bec-0a19e277778e',0,'http://localhost:3005/uploads/soal-CIFT/3-page/a6.png','2026-11-19 03:52:37.527928'),
(581,'','c00679d0-4e67-402f-9bec-0a19e277778e',0,'http://localhost:3005/uploads/soal-CIFT/3-page/b6.png','2026-11-19 03:52:37.529321'),
(582,'','c00679d0-4e67-402f-9bec-0a19e277778e',0,'http://localhost:3005/uploads/soal-CIFT/3-page/c6.png','2026-11-19 03:52:37.530771'),
(583,'','c00679d0-4e67-402f-9bec-0a19e277778e',0,'http://localhost:3005/uploads/soal-CIFT/3-page/d6.png','2026-11-19 03:52:37.532052'),
(584,'','c00679d0-4e67-402f-9bec-0a19e277778e',0,'http://localhost:3005/uploads/soal-CIFT/3-page/e6.png','2026-11-19 03:52:37.533318'),
(585,'','c00679d0-4e67-402f-9bec-0a19e277778e',1,'http://localhost:3005/uploads/soal-CIFT/3-page/f6.png','2026-11-19 03:52:37.534693'),
(586,'','eed97c1e-9802-456f-8f8a-a9228f409ef9',0,'http://localhost:3005/uploads/soal-CIFT/4-page/a1.png','2026-11-19 03:52:37.537497'),
(587,'','eed97c1e-9802-456f-8f8a-a9228f409ef9',0,'http://localhost:3005/uploads/soal-CIFT/4-page/b1.png','2026-11-19 03:52:37.538775'),
(588,'','eed97c1e-9802-456f-8f8a-a9228f409ef9',1,'http://localhost:3005/uploads/soal-CIFT/4-page/c1.png','2026-11-19 03:52:37.540032'),
(589,'','eed97c1e-9802-456f-8f8a-a9228f409ef9',0,'http://localhost:3005/uploads/soal-CIFT/4-page/d1.png','2026-11-19 03:52:37.542222'),
(590,'','eed97c1e-9802-456f-8f8a-a9228f409ef9',0,'http://localhost:3005/uploads/soal-CIFT/4-page/e1.png','2026-11-19 03:52:37.543848'),
(591,'','eed97c1e-9802-456f-8f8a-a9228f409ef9',0,'http://localhost:3005/uploads/soal-CIFT/4-page/f1.png','2026-11-19 03:52:37.545408'),
(592,'','54934ff2-dac4-48f1-9c36-996485d300f0',0,'http://localhost:3005/uploads/soal-CIFT/4-page/a2.png','2026-11-19 03:52:37.548338'),
(593,'','54934ff2-dac4-48f1-9c36-996485d300f0',1,'http://localhost:3005/uploads/soal-CIFT/4-page/b2.png','2026-11-19 03:52:37.549753'),
(594,'','54934ff2-dac4-48f1-9c36-996485d300f0',0,'http://localhost:3005/uploads/soal-CIFT/4-page/c2.png','2026-11-19 03:52:37.551273'),
(595,'','54934ff2-dac4-48f1-9c36-996485d300f0',0,'http://localhost:3005/uploads/soal-CIFT/4-page/d2.png','2026-11-19 03:52:37.552683'),
(596,'','54934ff2-dac4-48f1-9c36-996485d300f0',0,'http://localhost:3005/uploads/soal-CIFT/4-page/e2.png','2026-11-19 03:52:37.553955'),
(597,'','54934ff2-dac4-48f1-9c36-996485d300f0',0,'http://localhost:3005/uploads/soal-CIFT/4-page/f2.png','2026-11-19 03:52:37.555262'),
(598,'','dd86abbc-2fb9-47aa-9f43-4fc6514b68d0',0,'http://localhost:3005/uploads/soal-CIFT/4-page/a3.png','2026-11-19 03:52:37.558094'),
(599,'','dd86abbc-2fb9-47aa-9f43-4fc6514b68d0',1,'http://localhost:3005/uploads/soal-CIFT/4-page/b3.png','2026-11-19 03:52:37.559480'),
(600,'','dd86abbc-2fb9-47aa-9f43-4fc6514b68d0',0,'http://localhost:3005/uploads/soal-CIFT/4-page/c3.png','2026-11-19 03:52:37.560776'),
(601,'','dd86abbc-2fb9-47aa-9f43-4fc6514b68d0',0,'http://localhost:3005/uploads/soal-CIFT/4-page/d3.png','2026-11-19 03:52:37.562138'),
(602,'','dd86abbc-2fb9-47aa-9f43-4fc6514b68d0',0,'http://localhost:3005/uploads/soal-CIFT/4-page/e3.png','2026-11-19 03:52:37.563517'),
(603,'','dd86abbc-2fb9-47aa-9f43-4fc6514b68d0',0,'http://localhost:3005/uploads/soal-CIFT/4-page/f3.png','2026-11-19 03:52:37.564864'),
(604,'','932955f6-e8f7-4844-8986-0a621b00d3c6',0,'http://localhost:3005/uploads/soal-CIFT/4-page/a4.png','2026-11-19 03:52:37.567506'),
(605,'','932955f6-e8f7-4844-8986-0a621b00d3c6',0,'http://localhost:3005/uploads/soal-CIFT/4-page/b4.png','2026-11-19 03:52:37.568789'),
(606,'','932955f6-e8f7-4844-8986-0a621b00d3c6',0,'http://localhost:3005/uploads/soal-CIFT/4-page/c4.png','2026-11-19 03:52:37.570078'),
(607,'','932955f6-e8f7-4844-8986-0a621b00d3c6',0,'http://localhost:3005/uploads/soal-CIFT/4-page/d4.png','2026-11-19 03:52:37.571433'),
(608,'','932955f6-e8f7-4844-8986-0a621b00d3c6',1,'http://localhost:3005/uploads/soal-CIFT/4-page/e4.png','2026-11-19 03:52:37.572769'),
(609,'','932955f6-e8f7-4844-8986-0a621b00d3c6',0,'http://localhost:3005/uploads/soal-CIFT/4-page/f4.png','2026-11-19 03:52:37.574058'),
(610,'','3e1c620a-0d4d-4b74-9a51-2a4735f041a8',0,'http://localhost:3005/uploads/soal-CIFT/5-page/a1.png','2026-11-19 03:52:37.578220'),
(611,'','3e1c620a-0d4d-4b74-9a51-2a4735f041a8',0,'http://localhost:3005/uploads/soal-CIFT/5-page/b1.png','2026-11-19 03:52:37.579557'),
(612,'','3e1c620a-0d4d-4b74-9a51-2a4735f041a8',0,'http://localhost:3005/uploads/soal-CIFT/5-page/c1.png','2026-11-19 03:52:37.580833'),
(613,'','3e1c620a-0d4d-4b74-9a51-2a4735f041a8',0,'http://localhost:3005/uploads/soal-CIFT/5-page/d1.png','2026-11-19 03:52:37.582158'),
(614,'','3e1c620a-0d4d-4b74-9a51-2a4735f041a8',0,'http://localhost:3005/uploads/soal-CIFT/5-page/e1.png','2026-11-19 03:52:37.583442'),
(615,'','6545325b-8b2c-4010-bb3b-28ba7b2c24da',0,'http://localhost:3005/uploads/soal-CIFT/5-page/a2.png','2026-11-19 03:52:37.587635'),
(616,'','6545325b-8b2c-4010-bb3b-28ba7b2c24da',0,'http://localhost:3005/uploads/soal-CIFT/5-page/b2.png','2026-11-19 03:52:37.588961'),
(617,'','6545325b-8b2c-4010-bb3b-28ba7b2c24da',0,'http://localhost:3005/uploads/soal-CIFT/5-page/c2.png','2026-11-19 03:52:37.590333'),
(618,'','6545325b-8b2c-4010-bb3b-28ba7b2c24da',0,'http://localhost:3005/uploads/soal-CIFT/5-page/d2.png','2026-11-19 03:52:37.591728'),
(619,'','6545325b-8b2c-4010-bb3b-28ba7b2c24da',0,'http://localhost:3005/uploads/soal-CIFT/5-page/e2.png','2026-11-19 03:52:37.593070'),
(620,'','b5c7c885-d9e9-447b-95c6-4e95e26abeda',0,'http://localhost:3005/uploads/soal-CIFT/6-page/a1.png','2026-11-19 03:52:37.598148'),
(621,'','b5c7c885-d9e9-447b-95c6-4e95e26abeda',1,'http://localhost:3005/uploads/soal-CIFT/6-page/b1.png','2026-11-19 03:52:37.602863'),
(622,'','b5c7c885-d9e9-447b-95c6-4e95e26abeda',0,'http://localhost:3005/uploads/soal-CIFT/6-page/c1.png','2026-11-19 03:52:37.604370'),
(623,'','b5c7c885-d9e9-447b-95c6-4e95e26abeda',0,'http://localhost:3005/uploads/soal-CIFT/6-page/d1.png','2026-11-19 03:52:37.605751'),
(624,'','b5c7c885-d9e9-447b-95c6-4e95e26abeda',1,'http://localhost:3005/uploads/soal-CIFT/6-page/e1.png','2026-11-19 03:52:37.607185'),
(625,'','b1d6217a-6893-45f1-81ea-8f4d01997e55',1,'http://localhost:3005/uploads/soal-CIFT/6-page/a2.png','2026-11-19 03:52:37.611208'),
(626,'','b1d6217a-6893-45f1-81ea-8f4d01997e55',0,'http://localhost:3005/uploads/soal-CIFT/6-page/b2.png','2026-11-19 03:52:37.612548'),
(627,'','b1d6217a-6893-45f1-81ea-8f4d01997e55',0,'http://localhost:3005/uploads/soal-CIFT/6-page/c2.png','2026-11-19 03:52:37.613862'),
(628,'','b1d6217a-6893-45f1-81ea-8f4d01997e55',0,'http://localhost:3005/uploads/soal-CIFT/6-page/d2.png','2026-11-19 03:52:37.615236'),
(629,'','b1d6217a-6893-45f1-81ea-8f4d01997e55',1,'http://localhost:3005/uploads/soal-CIFT/6-page/e2.png','2026-11-19 03:52:37.616745'),
(630,'','34523f54-3827-4b27-8514-cc897ce027a1',1,'http://localhost:3005/uploads/soal-CIFT/6-page/a3.png','2026-11-19 03:52:37.619583'),
(631,'','34523f54-3827-4b27-8514-cc897ce027a1',0,'http://localhost:3005/uploads/soal-CIFT/6-page/b3.png','2026-11-19 03:52:37.620882'),
(632,'','34523f54-3827-4b27-8514-cc897ce027a1',0,'http://localhost:3005/uploads/soal-CIFT/6-page/c3.png','2026-11-19 03:52:37.622117'),
(633,'','34523f54-3827-4b27-8514-cc897ce027a1',1,'http://localhost:3005/uploads/soal-CIFT/6-page/d3.png','2026-11-19 03:52:37.623382'),
(634,'','34523f54-3827-4b27-8514-cc897ce027a1',0,'http://localhost:3005/uploads/soal-CIFT/6-page/e3.png','2026-11-19 03:52:37.624618'),
(635,'','68f4965a-ae16-4718-9f16-ef75b327af7b',0,'http://localhost:3005/uploads/soal-CIFT/6-page/a4.png','2026-11-19 03:52:37.627230'),
(636,'','68f4965a-ae16-4718-9f16-ef75b327af7b',0,'http://localhost:3005/uploads/soal-CIFT/6-page/b4.png','2026-11-19 03:52:37.628576'),
(637,'','68f4965a-ae16-4718-9f16-ef75b327af7b',1,'http://localhost:3005/uploads/soal-CIFT/6-page/c4.png','2026-11-19 03:52:37.629747'),
(638,'','68f4965a-ae16-4718-9f16-ef75b327af7b',0,'http://localhost:3005/uploads/soal-CIFT/6-page/d4.png','2026-11-19 03:52:37.630968'),
(639,'','68f4965a-ae16-4718-9f16-ef75b327af7b',1,'http://localhost:3005/uploads/soal-CIFT/6-page/e4.png','2026-11-19 03:52:37.632222'),
(640,'','ed229d61-3efc-4da8-9810-55b2b7b59478',0,'http://localhost:3005/uploads/soal-CIFT/6-page/a5.png','2026-11-19 03:52:37.634740'),
(641,'','ed229d61-3efc-4da8-9810-55b2b7b59478',1,'http://localhost:3005/uploads/soal-CIFT/6-page/b5.png','2026-11-19 03:52:37.635981'),
(642,'','ed229d61-3efc-4da8-9810-55b2b7b59478',0,'http://localhost:3005/uploads/soal-CIFT/6-page/c5.png','2026-11-19 03:52:37.637242'),
(643,'','ed229d61-3efc-4da8-9810-55b2b7b59478',0,'http://localhost:3005/uploads/soal-CIFT/6-page/d5.png','2026-11-19 03:52:37.638590'),
(644,'','ed229d61-3efc-4da8-9810-55b2b7b59478',1,'http://localhost:3005/uploads/soal-CIFT/6-page/e5.png','2026-11-19 03:52:37.639823'),
(645,'','ba0a62b1-d41e-4b67-81a8-d378a5f90e10',1,'http://localhost:3005/uploads/soal-CIFT/6-page/a6.png','2026-11-19 03:52:37.642444'),
(646,'','ba0a62b1-d41e-4b67-81a8-d378a5f90e10',0,'http://localhost:3005/uploads/soal-CIFT/6-page/b6.png','2026-11-19 03:52:37.643755'),
(647,'','ba0a62b1-d41e-4b67-81a8-d378a5f90e10',0,'http://localhost:3005/uploads/soal-CIFT/6-page/c6.png','2026-11-19 03:52:37.644963'),
(648,'','ba0a62b1-d41e-4b67-81a8-d378a5f90e10',1,'http://localhost:3005/uploads/soal-CIFT/6-page/d6.png','2026-11-19 03:52:37.646197'),
(649,'','ba0a62b1-d41e-4b67-81a8-d378a5f90e10',0,'http://localhost:3005/uploads/soal-CIFT/6-page/e6.png','2026-11-19 03:52:37.647481'),
(650,'','d83cced3-9390-4f7f-87f5-b6d63d849555',0,'http://localhost:3005/uploads/soal-CIFT/7-page/a1.png','2026-11-19 03:52:37.650187'),
(651,'','d83cced3-9390-4f7f-87f5-b6d63d849555',1,'http://localhost:3005/uploads/soal-CIFT/7-page/b1.png','2026-11-19 03:52:37.651535'),
(652,'','d83cced3-9390-4f7f-87f5-b6d63d849555',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c1.png','2026-11-19 03:52:37.652831'),
(653,'','d83cced3-9390-4f7f-87f5-b6d63d849555',0,'http://localhost:3005/uploads/soal-CIFT/7-page/d1.png','2026-11-19 03:52:37.654054'),
(654,'','d83cced3-9390-4f7f-87f5-b6d63d849555',1,'http://localhost:3005/uploads/soal-CIFT/7-page/e1.png','2026-11-19 03:52:37.655323'),
(655,'','4be56db4-a2e3-4a89-9f1a-62a86d9f0c0f',0,'http://localhost:3005/uploads/soal-CIFT/7-page/a2.png','2026-11-19 03:52:37.657658'),
(656,'','4be56db4-a2e3-4a89-9f1a-62a86d9f0c0f',1,'http://localhost:3005/uploads/soal-CIFT/7-page/b2.png','2026-11-19 03:52:37.666058'),
(657,'','4be56db4-a2e3-4a89-9f1a-62a86d9f0c0f',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c2.png','2026-11-19 03:52:37.667658'),
(658,'','4be56db4-a2e3-4a89-9f1a-62a86d9f0c0f',0,'http://localhost:3005/uploads/soal-CIFT/7-page/d2.png','2026-11-19 03:52:37.669174'),
(659,'','4be56db4-a2e3-4a89-9f1a-62a86d9f0c0f',1,'http://localhost:3005/uploads/soal-CIFT/7-page/e2.png','2026-11-19 03:52:37.670729'),
(660,'','bb197d12-65af-4f08-aad4-9879b07fa598',1,'http://localhost:3005/uploads/soal-CIFT/7-page/a3.png','2026-11-19 03:52:37.674295'),
(661,'','bb197d12-65af-4f08-aad4-9879b07fa598',0,'http://localhost:3005/uploads/soal-CIFT/7-page/b3.png','2026-11-19 03:52:37.675766'),
(662,'','bb197d12-65af-4f08-aad4-9879b07fa598',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c3.png','2026-11-19 03:52:37.677112'),
(663,'','bb197d12-65af-4f08-aad4-9879b07fa598',1,'http://localhost:3005/uploads/soal-CIFT/7-page/d3.png','2026-11-19 03:52:37.678426'),
(664,'','bb197d12-65af-4f08-aad4-9879b07fa598',0,'http://localhost:3005/uploads/soal-CIFT/7-page/e3.png','2026-11-19 03:52:37.679693'),
(665,'','8958a582-acb7-4552-b820-6d8f749e5b19',0,'http://localhost:3005/uploads/soal-CIFT/7-page/a4.png','2026-11-19 03:52:37.682435'),
(666,'','8958a582-acb7-4552-b820-6d8f749e5b19',1,'http://localhost:3005/uploads/soal-CIFT/7-page/b4.png','2026-11-19 03:52:37.683798'),
(667,'','8958a582-acb7-4552-b820-6d8f749e5b19',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c4.png','2026-11-19 03:52:37.685069'),
(668,'','8958a582-acb7-4552-b820-6d8f749e5b19',1,'http://localhost:3005/uploads/soal-CIFT/7-page/d4.png','2026-11-19 03:52:37.686408'),
(669,'','8958a582-acb7-4552-b820-6d8f749e5b19',0,'http://localhost:3005/uploads/soal-CIFT/7-page/e4.png','2026-11-19 03:52:37.687687'),
(670,'','cf6da2a2-688d-43f7-a0a8-8f88a86f986b',1,'http://localhost:3005/uploads/soal-CIFT/7-page/a5.png','2026-11-19 03:52:37.691387'),
(671,'','cf6da2a2-688d-43f7-a0a8-8f88a86f986b',0,'http://localhost:3005/uploads/soal-CIFT/7-page/b5.png','2026-11-19 03:52:37.692696'),
(672,'','cf6da2a2-688d-43f7-a0a8-8f88a86f986b',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c5.png','2026-11-19 03:52:37.693917'),
(673,'','cf6da2a2-688d-43f7-a0a8-8f88a86f986b',0,'http://localhost:3005/uploads/soal-CIFT/7-page/d5.png','2026-11-19 03:52:37.695130'),
(674,'','cf6da2a2-688d-43f7-a0a8-8f88a86f986b',1,'http://localhost:3005/uploads/soal-CIFT/7-page/e5.png','2026-11-19 03:52:37.696427'),
(675,'','5c289674-69e0-4feb-a177-1f8611939878',0,'http://localhost:3005/uploads/soal-CIFT/7-page/a6.png','2026-11-19 03:52:37.698927'),
(676,'','5c289674-69e0-4feb-a177-1f8611939878',0,'http://localhost:3005/uploads/soal-CIFT/7-page/b6.png','2026-11-19 03:52:37.700432'),
(677,'','5c289674-69e0-4feb-a177-1f8611939878',1,'http://localhost:3005/uploads/soal-CIFT/7-page/c6.png','2026-11-19 03:52:37.702043'),
(678,'','5c289674-69e0-4feb-a177-1f8611939878',1,'http://localhost:3005/uploads/soal-CIFT/7-page/d6.png','2026-11-19 03:52:37.703392'),
(679,'','5c289674-69e0-4feb-a177-1f8611939878',0,'http://localhost:3005/uploads/soal-CIFT/7-page/e6.png','2026-11-19 03:52:37.704614'),
(680,'','e0725030-d7d3-4ae9-90a9-52ce69173f7a',0,'http://localhost:3005/uploads/soal-CIFT/7-page/a7.png','2026-11-19 03:52:37.707307'),
(681,'','e0725030-d7d3-4ae9-90a9-52ce69173f7a',1,'http://localhost:3005/uploads/soal-CIFT/7-page/b7.png','2026-11-19 03:52:37.708766'),
(682,'','e0725030-d7d3-4ae9-90a9-52ce69173f7a',1,'http://localhost:3005/uploads/soal-CIFT/7-page/c7.png','2026-11-19 03:52:37.710035'),
(683,'','e0725030-d7d3-4ae9-90a9-52ce69173f7a',0,'http://localhost:3005/uploads/soal-CIFT/7-page/d7.png','2026-11-19 03:52:37.711397'),
(684,'','e0725030-d7d3-4ae9-90a9-52ce69173f7a',0,'http://localhost:3005/uploads/soal-CIFT/7-page/e7.png','2026-11-19 03:52:37.712719'),
(685,'','daf2ec0c-2211-409b-a4fa-db5474195ee1',1,'http://localhost:3005/uploads/soal-CIFT/7-page/a8.png','2026-11-19 03:52:37.715291'),
(686,'','daf2ec0c-2211-409b-a4fa-db5474195ee1',1,'http://localhost:3005/uploads/soal-CIFT/7-page/b8.png','2026-11-19 03:52:37.716600'),
(687,'','daf2ec0c-2211-409b-a4fa-db5474195ee1',0,'http://localhost:3005/uploads/soal-CIFT/7-page/c8.png','2026-11-19 03:52:37.717847'),
(688,'','daf2ec0c-2211-409b-a4fa-db5474195ee1',0,'http://localhost:3005/uploads/soal-CIFT/7-page/d8.png','2026-11-19 03:52:37.719184'),
(689,'','daf2ec0c-2211-409b-a4fa-db5474195ee1',0,'http://localhost:3005/uploads/soal-CIFT/7-page/e8.png','2026-11-19 03:52:37.720427'),
(690,'','0bc28a26-9502-4dbc-abd9-c0cd1a4c2648',0,'http://localhost:3005/uploads/soal-CIFT/8-page/a1.png','2026-11-19 03:52:37.725725'),
(691,'','0bc28a26-9502-4dbc-abd9-c0cd1a4c2648',0,'http://localhost:3005/uploads/soal-CIFT/8-page/b1.png','2026-11-19 03:52:37.727373'),
(692,'','0bc28a26-9502-4dbc-abd9-c0cd1a4c2648',0,'http://localhost:3005/uploads/soal-CIFT/8-page/c1.png','2026-11-19 03:52:37.728866'),
(693,'','0bc28a26-9502-4dbc-abd9-c0cd1a4c2648',0,'http://localhost:3005/uploads/soal-CIFT/8-page/d1.png','2026-11-19 03:52:37.730563'),
(694,'','0bc28a26-9502-4dbc-abd9-c0cd1a4c2648',0,'http://localhost:3005/uploads/soal-CIFT/8-page/e1.png','2026-11-19 03:52:37.732143'),
(695,'','0bc28a26-9502-4dbc-abd9-c0cd1a4c2648',0,'http://localhost:3005/uploads/soal-CIFT/8-page/f1.png','2026-11-19 03:52:37.733718'),
(696,'','dd7351da-2a2a-4d99-b9f2-fa0d1651f483',0,'http://localhost:3005/uploads/soal-CIFT/8-page/a2.png','2026-11-19 03:52:37.736611'),
(697,'','dd7351da-2a2a-4d99-b9f2-fa0d1651f483',0,'http://localhost:3005/uploads/soal-CIFT/8-page/b2.png','2026-11-19 03:52:37.738046'),
(698,'','dd7351da-2a2a-4d99-b9f2-fa0d1651f483',0,'http://localhost:3005/uploads/soal-CIFT/8-page/c2.png','2026-11-19 03:52:37.739440'),
(699,'','dd7351da-2a2a-4d99-b9f2-fa0d1651f483',0,'http://localhost:3005/uploads/soal-CIFT/8-page/d2.png','2026-11-19 03:52:37.740755'),
(700,'','dd7351da-2a2a-4d99-b9f2-fa0d1651f483',0,'http://localhost:3005/uploads/soal-CIFT/8-page/e2.png','2026-11-19 03:52:37.742123'),
(701,'','dd7351da-2a2a-4d99-b9f2-fa0d1651f483',0,'http://localhost:3005/uploads/soal-CIFT/8-page/f2.png','2026-11-19 03:52:37.743365'),
(702,'','9b9226f8-7163-401d-8223-6e67d6b91d8f',0,'http://localhost:3005/uploads/soal-CIFT/8-page/a3.png','2026-11-19 03:52:37.745980'),
(703,'','9b9226f8-7163-401d-8223-6e67d6b91d8f',0,'http://localhost:3005/uploads/soal-CIFT/8-page/b3.png','2026-11-19 03:52:37.747303'),
(704,'','9b9226f8-7163-401d-8223-6e67d6b91d8f',0,'http://localhost:3005/uploads/soal-CIFT/8-page/c3.png','2026-11-19 03:52:37.748668'),
(705,'','9b9226f8-7163-401d-8223-6e67d6b91d8f',0,'http://localhost:3005/uploads/soal-CIFT/8-page/d3.png','2026-11-19 03:52:37.749896'),
(706,'','9b9226f8-7163-401d-8223-6e67d6b91d8f',0,'http://localhost:3005/uploads/soal-CIFT/8-page/e3.png','2026-11-19 03:52:37.751144'),
(707,'','9b9226f8-7163-401d-8223-6e67d6b91d8f',0,'http://localhost:3005/uploads/soal-CIFT/8-page/f3.png','2026-11-19 03:52:37.752375'),
(708,'','8f70e777-08b8-4ea6-9df7-c63a0daacdef',0,'http://localhost:3005/uploads/soal-CIFT/9-page/a1.png','2026-11-19 03:52:37.756745'),
(709,'','8f70e777-08b8-4ea6-9df7-c63a0daacdef',0,'http://localhost:3005/uploads/soal-CIFT/9-page/b1.png','2026-11-19 03:52:37.758048'),
(710,'','8f70e777-08b8-4ea6-9df7-c63a0daacdef',0,'http://localhost:3005/uploads/soal-CIFT/9-page/c1.png','2026-11-19 03:52:37.759516'),
(711,'','8f70e777-08b8-4ea6-9df7-c63a0daacdef',0,'http://localhost:3005/uploads/soal-CIFT/9-page/d1.png','2026-11-19 03:52:37.760793'),
(712,'','8f70e777-08b8-4ea6-9df7-c63a0daacdef',1,'http://localhost:3005/uploads/soal-CIFT/9-page/e1.png','2026-11-19 03:52:37.762131'),
(713,'','8f70e777-08b8-4ea6-9df7-c63a0daacdef',0,'http://localhost:3005/uploads/soal-CIFT/9-page/f1.png','2026-11-19 03:52:37.763420'),
(714,'','b1eddc36-8321-40da-a16b-ae7f2ab6ee4d',0,'http://localhost:3005/uploads/soal-CIFT/9-page/a2.png','2026-11-19 03:52:37.766057'),
(715,'','b1eddc36-8321-40da-a16b-ae7f2ab6ee4d',0,'http://localhost:3005/uploads/soal-CIFT/9-page/b2.png','2026-11-19 03:52:37.767364'),
(716,'','b1eddc36-8321-40da-a16b-ae7f2ab6ee4d',0,'http://localhost:3005/uploads/soal-CIFT/9-page/c2.png','2026-11-19 03:52:37.768595'),
(717,'','b1eddc36-8321-40da-a16b-ae7f2ab6ee4d',0,'http://localhost:3005/uploads/soal-CIFT/9-page/d2.png','2026-11-19 03:52:37.769798'),
(718,'','b1eddc36-8321-40da-a16b-ae7f2ab6ee4d',1,'http://localhost:3005/uploads/soal-CIFT/9-page/e2.png','2026-11-19 03:52:37.771043'),
(719,'','b1eddc36-8321-40da-a16b-ae7f2ab6ee4d',0,'http://localhost:3005/uploads/soal-CIFT/9-page/f2.png','2026-11-19 03:52:37.772351'),
(720,'','2880141a-fac1-48cb-83dc-32343a0c7db9',0,'http://localhost:3005/uploads/soal-CIFT/9-page/a3.png','2026-11-19 03:52:37.774930'),
(721,'','2880141a-fac1-48cb-83dc-32343a0c7db9',0,'http://localhost:3005/uploads/soal-CIFT/9-page/b3.png','2026-11-19 03:52:37.776231'),
(722,'','2880141a-fac1-48cb-83dc-32343a0c7db9',0,'http://localhost:3005/uploads/soal-CIFT/9-page/c3.png','2026-11-19 03:52:37.777572'),
(723,'','2880141a-fac1-48cb-83dc-32343a0c7db9',0,'http://localhost:3005/uploads/soal-CIFT/9-page/d3.png','2026-11-19 03:52:37.778833'),
(724,'','2880141a-fac1-48cb-83dc-32343a0c7db9',1,'http://localhost:3005/uploads/soal-CIFT/9-page/e3.png','2026-11-19 03:52:37.780093'),
(725,'','2880141a-fac1-48cb-83dc-32343a0c7db9',0,'http://localhost:3005/uploads/soal-CIFT/9-page/f3.png','2026-11-19 03:52:37.781342'),
(726,'','af3db74e-00ca-4d9c-90d5-23ae09b4aeda',0,'http://localhost:3005/uploads/soal-CIFT/9-page/a4.png','2026-11-19 03:52:37.785704'),
(727,'','af3db74e-00ca-4d9c-90d5-23ae09b4aeda',1,'http://localhost:3005/uploads/soal-CIFT/9-page/b4.png','2026-11-19 03:52:37.787183'),
(728,'','af3db74e-00ca-4d9c-90d5-23ae09b4aeda',0,'http://localhost:3005/uploads/soal-CIFT/9-page/c4.png','2026-11-19 03:52:37.788508'),
(729,'','af3db74e-00ca-4d9c-90d5-23ae09b4aeda',0,'http://localhost:3005/uploads/soal-CIFT/9-page/d4.png','2026-11-19 03:52:37.789871'),
(730,'','af3db74e-00ca-4d9c-90d5-23ae09b4aeda',0,'http://localhost:3005/uploads/soal-CIFT/9-page/e4.png','2026-11-19 03:52:37.791404'),
(731,'','af3db74e-00ca-4d9c-90d5-23ae09b4aeda',0,'http://localhost:3005/uploads/soal-CIFT/9-page/f4.png','2026-11-19 03:52:37.792806'),
(732,'','fca971cf-c9ca-4359-920c-3b2a11695264',0,'http://localhost:3005/uploads/soal-CIFT/9-page/a5.png','2026-11-19 03:52:37.795421'),
(733,'','fca971cf-c9ca-4359-920c-3b2a11695264',0,'http://localhost:3005/uploads/soal-CIFT/9-page/b5.png','2026-11-19 03:52:37.796834'),
(734,'','fca971cf-c9ca-4359-920c-3b2a11695264',1,'http://localhost:3005/uploads/soal-CIFT/9-page/c5.png','2026-11-19 03:52:37.798334'),
(735,'','fca971cf-c9ca-4359-920c-3b2a11695264',0,'http://localhost:3005/uploads/soal-CIFT/9-page/d5.png','2026-11-19 03:52:37.799717'),
(736,'','fca971cf-c9ca-4359-920c-3b2a11695264',0,'http://localhost:3005/uploads/soal-CIFT/9-page/e5.png','2026-11-19 03:52:37.800948'),
(737,'','fca971cf-c9ca-4359-920c-3b2a11695264',0,'http://localhost:3005/uploads/soal-CIFT/9-page/f5.png','2026-11-19 03:52:37.802302'),
(738,'','ef4fc361-a5a5-4972-9688-f570d3525341',0,'http://localhost:3005/uploads/soal-CIFT/10-page/a1.png','2026-11-19 03:52:37.805143'),
(739,'','ef4fc361-a5a5-4972-9688-f570d3525341',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b1.png','2026-11-19 03:52:37.806511'),
(740,'','ef4fc361-a5a5-4972-9688-f570d3525341',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c1.png','2026-11-19 03:52:37.807833'),
(741,'','ef4fc361-a5a5-4972-9688-f570d3525341',1,'http://localhost:3005/uploads/soal-CIFT/10-page/d1.png','2026-11-19 03:52:37.809254'),
(742,'','ef4fc361-a5a5-4972-9688-f570d3525341',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e1.png','2026-11-19 03:52:37.810537'),
(743,'','ef4fc361-a5a5-4972-9688-f570d3525341',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f1.png','2026-11-19 03:52:37.811797'),
(744,'','14f0382e-619f-47d0-a043-6a0f7c1d562e',0,'http://localhost:3005/uploads/soal-CIFT/10-page/a2.png','2026-11-19 03:52:37.814534'),
(745,'','14f0382e-619f-47d0-a043-6a0f7c1d562e',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b2.png','2026-11-19 03:52:37.815790'),
(746,'','14f0382e-619f-47d0-a043-6a0f7c1d562e',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c2.png','2026-11-19 03:52:37.816932'),
(747,'','14f0382e-619f-47d0-a043-6a0f7c1d562e',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d2.png','2026-11-19 03:52:37.818109'),
(748,'','14f0382e-619f-47d0-a043-6a0f7c1d562e',1,'http://localhost:3005/uploads/soal-CIFT/10-page/e2.png','2026-11-19 03:52:37.819372'),
(749,'','14f0382e-619f-47d0-a043-6a0f7c1d562e',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f2.png','2026-11-19 03:52:37.820752'),
(750,'','2d0dae59-3c01-4a7d-8e6e-acd248f6df48',0,'http://localhost:3005/uploads/soal-CIFT/10-page/a3.png','2026-11-19 03:52:37.823286'),
(751,'','2d0dae59-3c01-4a7d-8e6e-acd248f6df48',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b3.png','2026-11-19 03:52:37.824538'),
(752,'','2d0dae59-3c01-4a7d-8e6e-acd248f6df48',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c3.png','2026-11-19 03:52:37.825792'),
(753,'','2d0dae59-3c01-4a7d-8e6e-acd248f6df48',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d3.png','2026-11-19 03:52:37.827101'),
(754,'','2d0dae59-3c01-4a7d-8e6e-acd248f6df48',1,'http://localhost:3005/uploads/soal-CIFT/10-page/e3.png','2026-11-19 03:52:37.828345'),
(755,'','2d0dae59-3c01-4a7d-8e6e-acd248f6df48',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f3.png','2026-11-19 03:52:37.829639'),
(756,'','91302d72-5bcf-45ab-9741-ffac9320d62c',1,'http://localhost:3005/uploads/soal-CIFT/10-page/a4.png','2026-11-19 03:52:37.832159'),
(757,'','91302d72-5bcf-45ab-9741-ffac9320d62c',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b4.png','2026-11-19 03:52:37.833506'),
(758,'','91302d72-5bcf-45ab-9741-ffac9320d62c',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c4.png','2026-11-19 03:52:37.834710'),
(759,'','91302d72-5bcf-45ab-9741-ffac9320d62c',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d4.png','2026-11-19 03:52:37.835859'),
(760,'','91302d72-5bcf-45ab-9741-ffac9320d62c',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e4.png','2026-11-19 03:52:37.837115'),
(761,'','91302d72-5bcf-45ab-9741-ffac9320d62c',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f4.png','2026-11-19 03:52:37.838323'),
(762,'','33743abe-beae-4c21-8c96-744d630fe631',1,'http://localhost:3005/uploads/soal-CIFT/10-page/a5.png','2026-11-19 03:52:37.841195'),
(763,'','33743abe-beae-4c21-8c96-744d630fe631',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b5.png','2026-11-19 03:52:37.842763'),
(764,'','33743abe-beae-4c21-8c96-744d630fe631',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c5.png','2026-11-19 03:52:37.844088'),
(765,'','33743abe-beae-4c21-8c96-744d630fe631',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d5.png','2026-11-19 03:52:37.845401'),
(766,'','33743abe-beae-4c21-8c96-744d630fe631',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e5.png','2026-11-19 03:52:37.846749'),
(767,'','33743abe-beae-4c21-8c96-744d630fe631',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f5.png','2026-11-19 03:52:37.848140'),
(768,'','18271802-f018-45fd-a000-b16505c1e57f',1,'http://localhost:3005/uploads/soal-CIFT/10-page/a6.png','2026-11-19 03:52:37.850915'),
(769,'','18271802-f018-45fd-a000-b16505c1e57f',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b6.png','2026-11-19 03:52:37.852414'),
(770,'','18271802-f018-45fd-a000-b16505c1e57f',0,'http://localhost:3005/uploads/soal-CIFT/10-page/c6.png','2026-11-19 03:52:37.853883'),
(771,'','18271802-f018-45fd-a000-b16505c1e57f',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d6.png','2026-11-19 03:52:37.855202'),
(772,'','18271802-f018-45fd-a000-b16505c1e57f',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e6.png','2026-11-19 03:52:37.856451'),
(773,'','18271802-f018-45fd-a000-b16505c1e57f',1,'http://localhost:3005/uploads/soal-CIFT/10-page/f6.png','2026-11-19 03:52:37.857717'),
(774,'','3a464b71-a7ae-49de-88ae-c9134eda8b5e',0,'http://localhost:3005/uploads/soal-CIFT/10-page/a7.png','2026-11-19 03:52:37.860185'),
(775,'','3a464b71-a7ae-49de-88ae-c9134eda8b5e',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b7.png','2026-11-19 03:52:37.861411'),
(776,'','3a464b71-a7ae-49de-88ae-c9134eda8b5e',1,'http://localhost:3005/uploads/soal-CIFT/10-page/c7.png','2026-11-19 03:52:37.862659'),
(777,'','3a464b71-a7ae-49de-88ae-c9134eda8b5e',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d7.png','2026-11-19 03:52:37.863917'),
(778,'','3a464b71-a7ae-49de-88ae-c9134eda8b5e',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e7.png','2026-11-19 03:52:37.865168'),
(779,'','3a464b71-a7ae-49de-88ae-c9134eda8b5e',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f7.png','2026-11-19 03:52:37.866437'),
(780,'','4b07c131-fff2-48b1-bdda-95f68a24de00',0,'http://localhost:3005/uploads/soal-CIFT/10-page/a8.png','2026-11-19 03:52:37.868834'),
(781,'','4b07c131-fff2-48b1-bdda-95f68a24de00',0,'http://localhost:3005/uploads/soal-CIFT/10-page/b8.png','2026-11-19 03:52:37.870094'),
(782,'','4b07c131-fff2-48b1-bdda-95f68a24de00',1,'http://localhost:3005/uploads/soal-CIFT/10-page/c8.png','2026-11-19 03:52:37.871341'),
(783,'','4b07c131-fff2-48b1-bdda-95f68a24de00',0,'http://localhost:3005/uploads/soal-CIFT/10-page/d8.png','2026-11-19 03:52:37.872574'),
(784,'','4b07c131-fff2-48b1-bdda-95f68a24de00',0,'http://localhost:3005/uploads/soal-CIFT/10-page/e8.png','2026-11-19 03:52:37.873771'),
(785,'','4b07c131-fff2-48b1-bdda-95f68a24de00',0,'http://localhost:3005/uploads/soal-CIFT/10-page/f8.png','2026-11-19 03:52:37.875025'),
(786,'','875f3bb4-f909-4526-b96d-385d037cbf44',0,'http://localhost:3005/uploads/soal-CIFT/11-page/a1.png','2026-11-19 03:52:37.879001'),
(787,'','875f3bb4-f909-4526-b96d-385d037cbf44',0,'http://localhost:3005/uploads/soal-CIFT/11-page/b1.png','2026-11-19 03:52:37.880275'),
(788,'','875f3bb4-f909-4526-b96d-385d037cbf44',0,'http://localhost:3005/uploads/soal-CIFT/11-page/c1.png','2026-11-19 03:52:37.881680'),
(789,'','875f3bb4-f909-4526-b96d-385d037cbf44',0,'http://localhost:3005/uploads/soal-CIFT/11-page/d1.png','2026-11-19 03:52:37.883132'),
(790,'','875f3bb4-f909-4526-b96d-385d037cbf44',0,'http://localhost:3005/uploads/soal-CIFT/11-page/e1.png','2026-11-19 03:52:37.884509'),
(791,'','88f18f0f-e0d7-4fcb-b364-bce4fa937639',0,'http://localhost:3005/uploads/soal-CIFT/11-page/a2.png','2026-11-19 03:52:37.887082'),
(792,'','88f18f0f-e0d7-4fcb-b364-bce4fa937639',0,'http://localhost:3005/uploads/soal-CIFT/11-page/b2.png','2026-11-19 03:52:37.888417'),
(793,'','88f18f0f-e0d7-4fcb-b364-bce4fa937639',0,'http://localhost:3005/uploads/soal-CIFT/11-page/c2.png','2026-11-19 03:52:37.889721'),
(794,'','88f18f0f-e0d7-4fcb-b364-bce4fa937639',0,'http://localhost:3005/uploads/soal-CIFT/11-page/d2.png','2026-11-19 03:52:37.890955'),
(795,'','88f18f0f-e0d7-4fcb-b364-bce4fa937639',0,'http://localhost:3005/uploads/soal-CIFT/11-page/e2.png','2026-11-19 03:52:37.892117'),
(796,'','f2b84fc5-64f6-472e-936d-3a90349d39f8',0,'http://localhost:3005/uploads/soal-CIFT/11-page/a3.png','2026-11-19 03:52:37.895132'),
(797,'','f2b84fc5-64f6-472e-936d-3a90349d39f8',0,'http://localhost:3005/uploads/soal-CIFT/11-page/b3.png','2026-11-19 03:52:37.896941'),
(798,'','f2b84fc5-64f6-472e-936d-3a90349d39f8',0,'http://localhost:3005/uploads/soal-CIFT/11-page/c3.png','2026-11-19 03:52:37.898994'),
(799,'','f2b84fc5-64f6-472e-936d-3a90349d39f8',0,'http://localhost:3005/uploads/soal-CIFT/11-page/d3.png','2026-11-19 03:52:37.900672'),
(800,'','f2b84fc5-64f6-472e-936d-3a90349d39f8',0,'http://localhost:3005/uploads/soal-CIFT/11-page/e3.png','2026-11-19 03:52:37.902175'),
(801,'','2130601a-88f0-49ae-86ad-0b36c6f22878',0,'http://localhost:3005/uploads/soal-CIFT/12-page/a1.png','2026-11-19 03:52:37.906708'),
(802,'','2130601a-88f0-49ae-86ad-0b36c6f22878',1,'http://localhost:3005/uploads/soal-CIFT/12-page/b1.png','2026-11-19 03:52:37.908043'),
(803,'','2130601a-88f0-49ae-86ad-0b36c6f22878',0,'http://localhost:3005/uploads/soal-CIFT/12-page/c1.png','2026-11-19 03:52:37.909456'),
(804,'','2130601a-88f0-49ae-86ad-0b36c6f22878',0,'http://localhost:3005/uploads/soal-CIFT/12-page/d1.png','2026-11-19 03:52:37.910711'),
(805,'','2130601a-88f0-49ae-86ad-0b36c6f22878',0,'http://localhost:3005/uploads/soal-CIFT/12-page/e1.png','2026-11-19 03:52:37.911948'),
(806,'','e88b7b34-f1a0-4c8a-9908-8675784f8750',1,'http://localhost:3005/uploads/soal-CIFT/12-page/a2.png','2026-11-19 03:52:37.914802'),
(807,'','e88b7b34-f1a0-4c8a-9908-8675784f8750',0,'http://localhost:3005/uploads/soal-CIFT/12-page/b2.png','2026-11-19 03:52:37.916115'),
(808,'','e88b7b34-f1a0-4c8a-9908-8675784f8750',0,'http://localhost:3005/uploads/soal-CIFT/12-page/c2.png','2026-11-19 03:52:37.917463'),
(809,'','e88b7b34-f1a0-4c8a-9908-8675784f8750',0,'http://localhost:3005/uploads/soal-CIFT/12-page/d2.png','2026-11-19 03:52:37.918812'),
(810,'','e88b7b34-f1a0-4c8a-9908-8675784f8750',0,'http://localhost:3005/uploads/soal-CIFT/12-page/e2.png','2026-11-19 03:52:37.920149'),
(811,'','72c034d8-678c-46a8-9e5f-c3ab00885b76',0,'http://localhost:3005/uploads/soal-CIFT/12-page/a3.png','2026-11-19 03:52:37.922690'),
(812,'','72c034d8-678c-46a8-9e5f-c3ab00885b76',0,'http://localhost:3005/uploads/soal-CIFT/12-page/b3.png','2026-11-19 03:52:37.923902'),
(813,'','72c034d8-678c-46a8-9e5f-c3ab00885b76',0,'http://localhost:3005/uploads/soal-CIFT/12-page/c3.png','2026-11-19 03:52:37.926208'),
(814,'','72c034d8-678c-46a8-9e5f-c3ab00885b76',1,'http://localhost:3005/uploads/soal-CIFT/12-page/d3.png','2026-11-19 03:52:37.927473'),
(815,'','72c034d8-678c-46a8-9e5f-c3ab00885b76',0,'http://localhost:3005/uploads/soal-CIFT/12-page/e3.png','2026-11-19 03:52:37.928747'),
(816,'','bb480ce4-18ba-4c98-a674-096fad7995dd',0,'http://localhost:3005/uploads/soal-CIFT/12-page/a4.png','2026-11-19 03:52:37.931412'),
(817,'','bb480ce4-18ba-4c98-a674-096fad7995dd',0,'http://localhost:3005/uploads/soal-CIFT/12-page/b4.png','2026-11-19 03:52:37.932851'),
(818,'','bb480ce4-18ba-4c98-a674-096fad7995dd',0,'http://localhost:3005/uploads/soal-CIFT/12-page/c4.png','2026-11-19 03:52:37.934214'),
(819,'','bb480ce4-18ba-4c98-a674-096fad7995dd',1,'http://localhost:3005/uploads/soal-CIFT/12-page/d4.png','2026-11-19 03:52:37.935541'),
(820,'','bb480ce4-18ba-4c98-a674-096fad7995dd',0,'http://localhost:3005/uploads/soal-CIFT/12-page/e4.png','2026-11-19 03:52:37.936858'),
(821,'','29691fdf-edd5-4ae6-bf0a-2f66047605d3',1,'http://localhost:3005/uploads/soal-CIFT/12-page/a5.png','2026-11-19 03:52:37.940793'),
(822,'','29691fdf-edd5-4ae6-bf0a-2f66047605d3',0,'http://localhost:3005/uploads/soal-CIFT/12-page/b5.png','2026-11-19 03:52:37.942177'),
(823,'','29691fdf-edd5-4ae6-bf0a-2f66047605d3',0,'http://localhost:3005/uploads/soal-CIFT/12-page/c5.png','2026-11-19 03:52:37.943983'),
(824,'','29691fdf-edd5-4ae6-bf0a-2f66047605d3',0,'http://localhost:3005/uploads/soal-CIFT/12-page/d5.png','2026-11-19 03:52:37.945536'),
(825,'','29691fdf-edd5-4ae6-bf0a-2f66047605d3',0,'http://localhost:3005/uploads/soal-CIFT/12-page/e5.png','2026-11-19 03:52:37.946866'),
(826,'','5f582784-68ab-4b21-82dd-fcd1ab96c9aa',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/a1.png','2026-11-19 03:52:37.949688'),
(827,'','5f582784-68ab-4b21-82dd-fcd1ab96c9aa',1,'http://localhost:3005/uploads/soal-CIFT/Last-page/b1.png','2026-11-19 03:52:37.950926'),
(828,'','5f582784-68ab-4b21-82dd-fcd1ab96c9aa',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/c1.png','2026-11-19 03:52:37.952227'),
(829,'','5f582784-68ab-4b21-82dd-fcd1ab96c9aa',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/d1.png','2026-11-19 03:52:37.953478'),
(830,'','5f582784-68ab-4b21-82dd-fcd1ab96c9aa',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/e1.png','2026-11-19 03:52:37.954855'),
(831,'','81a65902-d702-4160-87b2-0181f49bec49',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/a2.png','2026-11-19 03:52:37.957464'),
(832,'','81a65902-d702-4160-87b2-0181f49bec49',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/b2.png','2026-11-19 03:52:37.958673'),
(833,'','81a65902-d702-4160-87b2-0181f49bec49',1,'http://localhost:3005/uploads/soal-CIFT/Last-page/c2.png','2026-11-19 03:52:37.959923'),
(834,'','81a65902-d702-4160-87b2-0181f49bec49',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/d2.png','2026-11-19 03:52:37.961258'),
(835,'','81a65902-d702-4160-87b2-0181f49bec49',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/e2.png','2026-11-19 03:52:37.962548'),
(836,'','0443818d-9f2f-4f8a-a66c-6a7a4f170510',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/a3.png','2026-11-19 03:52:37.965019'),
(837,'','0443818d-9f2f-4f8a-a66c-6a7a4f170510',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/b3.png','2026-11-19 03:52:37.966425'),
(838,'','0443818d-9f2f-4f8a-a66c-6a7a4f170510',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/c3.png','2026-11-19 03:52:37.967712'),
(839,'','0443818d-9f2f-4f8a-a66c-6a7a4f170510',1,'http://localhost:3005/uploads/soal-CIFT/Last-page/d3.png','2026-11-19 03:52:37.969034'),
(840,'','0443818d-9f2f-4f8a-a66c-6a7a4f170510',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/e3.png','2026-11-19 03:52:37.970420'),
(841,'','51447b05-ff19-4dc5-a761-7bfd1c1d8269',1,'http://localhost:3005/uploads/soal-CIFT/Last-page/a4.png','2026-11-19 03:52:37.972970'),
(842,'','51447b05-ff19-4dc5-a761-7bfd1c1d8269',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/b4.png','2026-11-19 03:52:37.974242'),
(843,'','51447b05-ff19-4dc5-a761-7bfd1c1d8269',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/c4.png','2026-11-19 03:52:37.975425'),
(844,'','51447b05-ff19-4dc5-a761-7bfd1c1d8269',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/d4.png','2026-11-19 03:52:37.976601'),
(845,'','51447b05-ff19-4dc5-a761-7bfd1c1d8269',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/e4.png','2026-11-19 03:52:37.977862'),
(846,'','482b64b2-c0c0-4a65-a87d-ec54e27771fe',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/a5.png','2026-11-19 03:52:37.980953'),
(847,'','482b64b2-c0c0-4a65-a87d-ec54e27771fe',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/b5.png','2026-11-19 03:52:37.982283'),
(848,'','482b64b2-c0c0-4a65-a87d-ec54e27771fe',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/c5.png','2026-11-19 03:52:37.983510'),
(849,'','482b64b2-c0c0-4a65-a87d-ec54e27771fe',1,'http://localhost:3005/uploads/soal-CIFT/Last-page/d5.png','2026-11-19 03:52:37.984796'),
(850,'','482b64b2-c0c0-4a65-a87d-ec54e27771fe',0,'http://localhost:3005/uploads/soal-CIFT/Last-page/e5.png','2026-11-19 03:52:37.986087');
/*!40000 ALTER TABLE `questionchoices` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `questions`
--

DROP TABLE IF EXISTS `questions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `questions` (
  `id` uuid NOT NULL DEFAULT uuid(),
  `noSoal` int(11) DEFAULT NULL,
  `noSoalOverall` int(11) DEFAULT NULL,
  `questionText` varchar(255) DEFAULT NULL,
  `questionType` enum('choice','essay','multi-choice') DEFAULT NULL,
  `sectionId` uuid DEFAULT NULL,
  `imagePath` longtext DEFAULT NULL,
  `questionInstructions` text DEFAULT NULL,
  `created_at` timestamp(6) NOT NULL DEFAULT current_timestamp(6),
  PRIMARY KEY (`id`),
  KEY `FK_questionSection` (`sectionId`),
  CONSTRAINT `FK_questionSection` FOREIGN KEY (`sectionId`) REFERENCES `sections` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `questions`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `questions` WRITE;
/*!40000 ALTER TABLE `questions` DISABLE KEYS */;
INSERT INTO `questions` VALUES
('962c0aeb-9214-46c6-9ab5-00d3a24873de',10,28,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/7-page/soal-4.png',NULL,'2026-11-19 03:49:42.560793'),
('81a65902-d702-4160-87b2-0181f49bec49',7,58,'Pilih 1 opsi','choice','9aa6c1e0-72fb-4f47-95c7-5b16bddbee66','http://localhost:3005/uploads/soal-CIFT/Last-page/soal-2.png',NULL,'2026-11-19 03:52:37.956169'),
('33c530f2-b325-47c7-ae55-02e2799fd6a5',8,79,'Pilih yang paling menggambarkan anda','choice','7c8b8cd6-2175-4eda-9add-e0cc8e9c659c','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.938747'),
('67654ca3-b500-4fc6-9e78-036660126838',8,19,'Pilih yang paling menggambarkan anda','choice','ad9737ff-4d80-40f1-bde0-9fbd0a53c6f0','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.696793'),
('8820ed96-4237-4b76-b1f7-04a6ba57ee33',1,1,'Pilih yang paling menggambarkan anda. Ini hanya contoh soal dan tidak berpengaruh pada penilaian akhir','choice','91f0af2f-39ec-48c0-addb-2ab1ebd6b779','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.615652'),
('27b797eb-f13c-44ef-b2c8-050e6f80c3e1',5,40,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/9-page/soal-5.png',NULL,'2026-11-19 03:49:42.666872'),
('d6c4de23-3a7c-4eb4-b8ae-066c1cd0c5d3',3,64,'Pilih yang paling menggambarkan anda','choice','0712bf64-abd1-4e09-b105-450a4932a33e','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.878134'),
('dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf',7,10,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/3-page/soal-4.png',NULL,'2026-11-19 03:49:42.398657'),
('bb480ce4-18ba-4c98-a674-096fad7995dd',4,55,'Pilih 1 opsi','choice','9aa6c1e0-72fb-4f47-95c7-5b16bddbee66','http://localhost:3005/uploads/soal-CIFT/12-page/soal-4.png',NULL,'2026-11-19 03:52:37.930077'),
('c00679d0-4e67-402f-9bec-0a19e277778e',9,12,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/3-page/soal-6.png',NULL,'2026-11-19 03:52:37.526588'),
('932955f6-e8f7-4844-8986-0a621b00d3c6',13,16,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/4-page/soal4.png',NULL,'2026-11-19 03:52:37.566177'),
('0b9ef0ff-167f-45a0-b00d-0a79789f9880',8,39,'Pilih yang paling menggambarkan anda','choice','f9000b87-5a01-481e-9107-2558875a5c3b','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.780803'),
('2130601a-88f0-49ae-86ad-0b36c6f22878',1,52,'Pilih 1 opsi','choice','9aa6c1e0-72fb-4f47-95c7-5b16bddbee66','http://localhost:3005/uploads/soal-CIFT/12-page/soal-1.png',NULL,'2026-11-19 03:52:37.905159'),
('8c58c898-7fce-46e3-8029-0b8aa08bff9d',3,35,'Pilih 1 opsi','choice','7c9e073c-1780-4e61-8a2b-9a7d6e40974e','http://localhost:3005/uploads/soal-CIFT/8-page/soal-3.png','Pada bagian ini, Anda akan melihat satu kotak besar dengan kotak-kotak lebih kecil didalamnya. Anggap kotak besar tersebut sebagai kain yang berpola atau bermotif. Tugas Anda untuk memilih satu kotak dari keenam kotak disebelah kanan yang memiliki pola yang sama dengan kotak besar. Untuk soal ini jawaban yang benar adalah pilihan F.','2026-11-19 03:49:42.619795'),
('281e1fda-e1da-44a1-9ffe-0cec0f1f032a',7,58,'Pilih 1 opsi','choice','00529a83-4397-4fc8-a99b-6781d9395936','http://localhost:3005/uploads/soal-CIFT/Last-page/soal-2.png',NULL,'2026-11-19 03:49:42.824624'),
('6259bc67-d038-4d5b-990b-0e029c6790ed',9,27,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/7-page/soal-3.png',NULL,'2026-11-19 03:49:42.551466'),
('773a6621-a9b4-4386-97a7-0e6d6d03bffe',9,20,'Pilih yang paling menggambarkan anda','choice','ad9737ff-4d80-40f1-bde0-9fbd0a53c6f0','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.700906'),
('bd2ab6e5-6818-4365-9ca9-0e88c4699cbc',14,32,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/7-page/soal-8.png',NULL,'2026-11-19 03:49:42.592266'),
('92b63413-839a-4d9d-806d-10408acea26d',9,60,'Pilih 1 opsi','choice','00529a83-4397-4fc8-a99b-6781d9395936','http://localhost:3005/uploads/soal-CIFT/Last-page/soal-4.png',NULL,'2026-11-19 03:49:42.839791'),
('7bbd23b1-615d-4b43-b862-10bef8734195',9,10,'Pilih yang paling menggambarkan anda','choice','5205b979-a794-4773-ae17-51523ca41107','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.658007'),
('fb72a784-3faf-4fdc-b0c8-1206c9c94a0f',7,48,'Pilih yang paling menggambarkan anda','choice','d4b433d3-0f56-4d8e-b09c-8eb9281b71a4','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.815738'),
('f8c4a0c2-56e0-4e2f-abb0-124ed8411be0',5,56,'Pilih yang paling menggambarkan anda','choice','2886d673-72de-47d8-958b-0ecdcd783a0f','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.847256'),
('b3c11233-da27-46a2-831a-12805a34480d',3,4,'Pilih yang paling menggambarkan anda','choice','5205b979-a794-4773-ae17-51523ca41107','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.632746'),
('76894a3a-ea08-4159-86e4-12edcf70b87c',8,89,'Pilih yang paling menggambarkan anda','choice','d9bea702-9ae4-4fd0-89f2-a3c061b6010a','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.976916'),
('786804e5-0a08-4159-967c-137027a2fb42',10,91,'Pilih yang paling menggambarkan anda','choice','d9bea702-9ae4-4fd0-89f2-a3c061b6010a','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.984907'),
('31bf53f8-d5e6-4528-9d55-13a1e2cf15bc',10,71,'Pilih yang paling menggambarkan anda','choice','0712bf64-abd1-4e09-b105-450a4932a33e','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.906290'),
('78a2ab12-381c-4b30-baa8-13df583c152d',2,73,'Pilih yang paling menggambarkan anda','choice','7c8b8cd6-2175-4eda-9add-e0cc8e9c659c','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.915594'),
('00e73cf9-6021-4a2d-b63b-14d2a56d2db6',1,17,'Pilih 2 opsi','multi-choice','ef1ab0ea-c78a-482a-bbe4-a20690b7cca7','http://localhost:3005/uploads/soal-CIFT/5-page/soal-1.png','Pada bagian ini, saudara akan melihat 4 kotak dengan gambar-gambar, tanda atau bangun ruang didalamnya. Tugas Saudara untuk mencari dua kotak dengan gambar yang berbeda jika dibandingkan dengan ketiga kotak lainnya. Jadi pada bagian ini  Sdr diminta untuk memilih 2 jawaban pada setiap soalnya. Untuk soal ini jawaban yang benar adalah B dan D','2026-11-19 03:49:42.470894'),
('72b884af-4fd9-47c4-8610-158a858cd62c',3,54,'Pilih 1 opsi','choice','00529a83-4397-4fc8-a99b-6781d9395936','http://localhost:3005/uploads/soal-CIFT/12-page/soal-3.png',NULL,'2026-11-19 03:49:42.792386'),
('8cb18ebd-7b41-47ad-82f4-177ea4a0a627',5,66,'Pilih yang paling menggambarkan anda','choice','0712bf64-abd1-4e09-b105-450a4932a33e','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.885534'),
('82292898-7f36-4ac1-90e7-194d4a4896fa',6,37,'Pilih yang paling menggambarkan anda','choice','f9000b87-5a01-481e-9107-2558875a5c3b','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.772919'),
('44e0e528-bfda-4d09-ada0-19a4838a5814',4,7,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/3-page/soal-1.png',NULL,'2026-11-19 03:49:42.364689'),
('e7b7d9ef-517c-4bf2-87b8-1f0c7be4b845',2,23,'Pilih yang paling menggambarkan anda','choice','95430fce-da85-4aee-90f9-6ced14f153b1','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.714476'),
('5c289674-69e0-4feb-a177-1f8611939878',12,30,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/7-page/soal-6.png',NULL,'2026-11-19 03:52:37.697663'),
('8b9661cc-b483-4dfe-a548-1fe60379c0cc',4,39,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/9-page/soal-4.png',NULL,'2026-11-19 03:49:42.658471'),
('ac56296d-1779-499f-b2f4-20119c9abf6f',7,10,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/3-page/soal-4.png',NULL,'2026-11-19 03:52:37.504599'),
('af3db74e-00ca-4d9c-90d5-23ae09b4aeda',4,39,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/9-page/soal-4.png',NULL,'2026-11-19 03:52:37.783417'),
('7bc8a387-5e8c-4a40-9a6f-23fe040e2475',9,70,'Pilih yang paling menggambarkan anda','choice','0712bf64-abd1-4e09-b105-450a4932a33e','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.901239'),
('4e46ff3d-24fe-4bb6-9975-246041263321',1,12,'Pilih yang paling menggambarkan anda','choice','ad9737ff-4d80-40f1-bde0-9fbd0a53c6f0','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.667092'),
('348581d7-efc9-4fb4-aa7d-28137ecef6e7',11,46,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/10-page/soal-6.png',NULL,'2026-11-19 03:49:42.723564'),
('6545325b-8b2c-4010-bb3b-28ba7b2c24da',2,18,'Pilih 2 opsi','multi-choice','c563d1ab-63ee-44f6-aacb-554cd793c609','http://localhost:3005/uploads/soal-CIFT/5-page/soal-2.png','Pada bagian ini, saudara akan melihat 4 kotak dengan gambar-gambar, tanda atau bangun ruang didalamnya. Tugas Saudara untuk mencari dua kotak dengan gambar yang berbeda jika dibandingkan dengan ketiga kotak lainnya. Jadi pada bagian ini  Sdr diminta untuk memilih 2 jawaban pada setiap soalnya. Untuk soal ini jawaban yang benar adalah C dan E','2026-11-19 03:52:37.586144'),
('f571aafc-eab4-441f-8fda-29d8afc0cf84',3,51,'Pilih 1 opsi','choice','254f0769-942f-4ed9-b80d-4a4b5b42c169','http://localhost:3005/uploads/soal-CIFT/11-page/soal-3.png','Pada soal ketiga, posisi titik berada di atas garis lengkung dan berada dalam persegi panjang. Maka jawaban yang benar adalah B, karena titik masih dapat ditempatkan diatas garis lengkung dan didalam segiempat.','2026-11-19 03:49:42.768210'),
('30bc5e6a-e612-4cca-85aa-29e93e7fa5ff',5,23,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/6-page/soal-5.png',NULL,'2026-11-19 03:49:42.518977'),
('3e1c620a-0d4d-4b74-9a51-2a4735f041a8',1,17,'Pilih 2 opsi','multi-choice','c563d1ab-63ee-44f6-aacb-554cd793c609','http://localhost:3005/uploads/soal-CIFT/5-page/soal-1.png','Pada bagian ini, saudara akan melihat 4 kotak dengan gambar-gambar, tanda atau bangun ruang didalamnya. Tugas Saudara untuk mencari dua kotak dengan gambar yang berbeda jika dibandingkan dengan ketiga kotak lainnya. Jadi pada bagian ini  Sdr diminta untuk memilih 2 jawaban pada setiap soalnya. Untuk soal ini jawaban yang benar adalah B dan D','2026-11-19 03:52:37.576793'),
('42eddbc0-c9c9-4118-85a9-2afe38592064',2,13,'Pilih yang paling menggambarkan anda','choice','ad9737ff-4d80-40f1-bde0-9fbd0a53c6f0','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.671127'),
('dda1f472-efee-4c81-b020-2b45a3458017',2,20,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/6-page/soal-2.png',NULL,'2026-11-19 03:49:42.495728'),
('e3598a77-99b0-4d2f-88ac-2c64814e673e',6,87,'Pilih yang paling menggambarkan anda','choice','d9bea702-9ae4-4fd0-89f2-a3c061b6010a','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.969660'),
('116e3226-7c44-41b0-be00-2d595b394c60',2,50,'Pilih 1 opsi','choice','254f0769-942f-4ed9-b80d-4a4b5b42c169','http://localhost:3005/uploads/soal-CIFT/11-page/soal-2.png','Pada soal kedua, posisi titik berada dalam area dua buah segitiga yang berpotongan. Maka jawaban yang benar adalah D, karena posisi titik masih bisa ditempatkan dalam 2 buah segitiga.','2026-11-19 03:49:42.758233'),
('207d4442-e6aa-424f-9cff-2f13e310f37d',9,80,'Pilih yang paling menggambarkan anda','choice','7c8b8cd6-2175-4eda-9add-e0cc8e9c659c','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.942528'),
('29691fdf-edd5-4ae6-bf0a-2f66047605d3',5,56,'Pilih 1 opsi','choice','9aa6c1e0-72fb-4f47-95c7-5b16bddbee66','http://localhost:3005/uploads/soal-CIFT/12-page/soal-5.png',NULL,'2026-11-19 03:52:37.938223'),
('29eeee26-bd93-485e-9d1c-2f7d39c60b7b',12,47,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/10-page/soal-7.png',NULL,'2026-11-19 03:49:42.732128'),
('af0ea1a9-d66a-44d2-9a30-318777b32b05',8,59,'Pilih 1 opsi','choice','00529a83-4397-4fc8-a99b-6781d9395936','http://localhost:3005/uploads/soal-CIFT/Last-page/soal-3.png',NULL,'2026-11-19 03:49:42.832142'),
('ee710d22-38dd-4aa6-81a4-321ef4ad5ffd',6,57,'Pilih 1 opsi','choice','00529a83-4397-4fc8-a99b-6781d9395936','http://localhost:3005/uploads/soal-CIFT/Last-page/soal-1.png',NULL,'2026-11-19 03:49:42.814801'),
('2880141a-fac1-48cb-83dc-32343a0c7db9',3,38,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/9-page/soal-3.png',NULL,'2026-11-19 03:52:37.773685'),
('43a72502-1e65-47cb-8bcc-34147445a2bd',4,75,'Pilih yang paling menggambarkan anda','choice','7c8b8cd6-2175-4eda-9add-e0cc8e9c659c','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.923190'),
('e8ab4f0e-80e9-4179-988c-34aa8982bc78',1,32,'Pilih yang paling menggambarkan anda','choice','f9000b87-5a01-481e-9107-2558875a5c3b','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.753812'),
('1181f7d3-92b4-4145-bafb-352452223673',3,3,'Pilih 1 opsi','choice','e2007ff3-64fb-48bc-a6ef-cf92eb2d6b99','http://localhost:3005/uploads/soal-CIFT/1-page/2-soal.png','Perhatikan kotak 1, 2, dan 3. Setiap kotak menunjukkan perubahan pola gambar. Kotak ke-4 masih kosong. Tugas Anda adalah menentukan gambar yang tepat untuk kotak ke-4 berdasarkan pola perubahan tersebut. Untuk soal nomor ini, gambar yang benar adalah pilihan E. Silhakn Anda klik pada huruf E.','2026-11-19 03:49:42.322215'),
('bd3368ba-73cf-4fb5-a38a-35428c548301',6,27,'Pilih yang paling menggambarkan anda','choice','95430fce-da85-4aee-90f9-6ced14f153b1','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.729754'),
('e6379842-1781-4611-a2d0-35c64a2a087d',9,50,'Pilih yang paling menggambarkan anda','choice','d4b433d3-0f56-4d8e-b09c-8eb9281b71a4','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.823468'),
('875f3bb4-f909-4526-b96d-385d037cbf44',1,49,'Pilih 1 opsi','choice','73b5931c-4fb7-4c3e-99c3-d3a0c5efc94d','http://localhost:3005/uploads/soal-CIFT/11-page/soal-1.png','Pada soal pertama, posisi titik berada dalam perpotongan bentuk persegi dan lingkaran. Maka jawaban yang benar adalah C karena posisi titik masih berada dalam perpotongan persegi dan lingkaran.','2026-11-19 03:52:37.877710'),
('9b2f3999-f0db-4d21-a8ca-399cb48ad763',9,30,'Pilih yang paling menggambarkan anda','choice','95430fce-da85-4aee-90f9-6ced14f153b1','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.743989'),
('f2b84fc5-64f6-472e-936d-3a90349d39f8',3,51,'Pilih 1 opsi','choice','73b5931c-4fb7-4c3e-99c3-d3a0c5efc94d','http://localhost:3005/uploads/soal-CIFT/11-page/soal-3.png','Pada soal ketiga, posisi titik berada di atas garis lengkung dan berada dalam persegi panjang. Maka jawaban yang benar adalah B, karena titik masih dapat ditempatkan diatas garis lengkung dan didalam segiempat.','2026-11-19 03:52:37.893466'),
('fca971cf-c9ca-4359-920c-3b2a11695264',5,40,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/9-page/soal-5.png',NULL,'2026-11-19 03:52:37.794136'),
('c2f681bc-541f-4b73-a338-3e907913bde9',10,61,'Pilih yang paling menggambarkan anda','choice','2886d673-72de-47d8-958b-0ecdcd783a0f','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.865632'),
('598efbfa-f4d5-4c62-9fa0-3f8fcb64d703',1,52,'Pilih yang paling menggambarkan anda','choice','2886d673-72de-47d8-958b-0ecdcd783a0f','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.832120'),
('9d561d4e-78c1-4c28-89b6-404722a4c324',2,2,'Pilih 1 opsi','choice','e2007ff3-64fb-48bc-a6ef-cf92eb2d6b99','http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png','Perhatikan kotak 1, 2, dan 3. Setiap kotak menunjukkan perubahan pola gambar. Kotak ke-4 masih kosong. Tugas Anda adalah menentukan gambar yang tepat untuk kotak ke-4 berdasarkan pola perubahan tersebut. Untuk soal nomor ini, gambar yang benar adalah pilihan E. Silhakn Anda klik pada huruf E.','2026-11-19 03:49:42.313523'),
('4fb7499a-20cc-403d-a8be-421e6ee64c3c',4,55,'Pilih 1 opsi','choice','00529a83-4397-4fc8-a99b-6781d9395936','http://localhost:3005/uploads/soal-CIFT/12-page/soal-4.png',NULL,'2026-11-19 03:49:42.799874'),
('4d4c33b4-a637-40ea-8a71-4281dc49621f',7,8,'Pilih yang paling menggambarkan anda','choice','5205b979-a794-4773-ae17-51523ca41107','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.649235'),
('3a2e45dd-489c-41fa-b62b-43613212c92a',2,3,'Pilih yang paling menggambarkan anda','choice','5205b979-a794-4773-ae17-51523ca41107','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.628143'),
('4501ebea-bc37-45b8-b5e6-44118b606503',3,21,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/6-page/soal-3.png',NULL,'2026-11-19 03:49:42.503733'),
('ef2ab6d9-1488-43bf-8401-4509740f61b1',11,29,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/7-page/soal-5.png',NULL,'2026-11-19 03:49:42.568371'),
('ba57a6ee-9320-42b3-a363-4516650068fb',1,52,'Pilih 1 opsi','choice','00529a83-4397-4fc8-a99b-6781d9395936','http://localhost:3005/uploads/soal-CIFT/12-page/soal-1.png',NULL,'2026-11-19 03:49:42.776893'),
('2736e913-00fa-4033-b4fe-45df8c356a4c',1,4,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/2/soal-1.png',NULL,'2026-11-19 03:52:37.435255'),
('c80e1cb6-353f-4f74-81a0-4907ddb4cd17',3,6,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/2/soal-3.png',NULL,'2026-11-19 03:49:42.353844'),
('4184e58f-dc00-4df8-b12f-4946032d5536',12,30,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/7-page/soal-6.png',NULL,'2026-11-19 03:49:42.576926'),
('87eab9b0-13dc-4e74-8923-4b894fe2ee01',7,58,'Pilih yang paling menggambarkan anda','choice','2886d673-72de-47d8-958b-0ecdcd783a0f','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.854459'),
('551fb8e0-0861-4558-baa1-4c52120c87e6',8,69,'Pilih yang paling menggambarkan anda','choice','0712bf64-abd1-4e09-b105-450a4932a33e','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.897068'),
('90f72a07-0fa6-4218-8a65-4cdc828af6d3',2,5,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/2/soal-2.png',NULL,'2026-11-19 03:49:42.342310'),
('0eb9ea31-7644-45a0-b2ca-4d707e9d92b4',6,41,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/10-page/soal-1.png',NULL,'2026-11-19 03:49:42.676582'),
('b5c7c885-d9e9-447b-95c6-4e95e26abeda',1,19,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/6-page/soal-1.png',NULL,'2026-11-19 03:52:37.595854'),
('4a3b4485-085a-4402-a01b-4ea1c2e182ff',12,15,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/4-page/soal3.png',NULL,'2026-11-19 03:49:42.451428'),
('4515ae4e-4797-4bbd-b7d7-4f226911c27d',7,18,'Pilih yang paling menggambarkan anda','choice','ad9737ff-4d80-40f1-bde0-9fbd0a53c6f0','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.691844'),
('dd86abbc-2fb9-47aa-9f43-4fc6514b68d0',12,15,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/4-page/soal3.png',NULL,'2026-11-19 03:52:37.556637'),
('e14de3a3-4485-4433-ab35-52ba01eb8301',4,65,'Pilih yang paling menggambarkan anda','choice','0712bf64-abd1-4e09-b105-450a4932a33e','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.881880'),
('e0725030-d7d3-4ae9-90a9-52ce69173f7a',13,31,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/7-page/soal-7.png',NULL,'2026-11-19 03:52:37.705933'),
('ed229d61-3efc-4da8-9810-55b2b7b59478',5,23,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/6-page/soal-5.png',NULL,'2026-11-19 03:52:37.633490'),
('85c9e013-e47c-4169-8e85-5abe65604990',2,33,'Pilih yang paling menggambarkan anda','choice','f9000b87-5a01-481e-9107-2558875a5c3b','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.757613'),
('fdc84ad2-71ed-4a4c-a356-5cefd5012561',5,16,'Pilih yang paling menggambarkan anda','choice','ad9737ff-4d80-40f1-bde0-9fbd0a53c6f0','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.683872'),
('c0e41d60-0e59-4260-9e04-618f133f70b8',2,63,'Pilih yang paling menggambarkan anda','choice','0712bf64-abd1-4e09-b105-450a4932a33e','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.874361'),
('4be56db4-a2e3-4a89-9f1a-62a86d9f0c0f',8,26,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/7-page/soal-2.png',NULL,'2026-11-19 03:52:37.656559'),
('21eda41c-b47d-48ff-b8ba-652a8c89bac0',9,60,'Pilih yang paling menggambarkan anda','choice','2886d673-72de-47d8-958b-0ecdcd783a0f','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.861943'),
('bb9ebdca-7a9b-4331-9a98-66764d9cfe96',5,8,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/3-page/soal-2.png',NULL,'2026-11-19 03:52:37.479854'),
('fca6d9f5-ec9b-4dec-affd-685ac52362bf',13,16,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/4-page/soal4.png',NULL,'2026-11-19 03:49:42.460487'),
('ecf9bc12-7312-4ff1-93f0-69efe78f9ad2',2,53,'Pilih yang paling menggambarkan anda','choice','2886d673-72de-47d8-958b-0ecdcd783a0f','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.836029'),
('14f0382e-619f-47d0-a043-6a0f7c1d562e',7,42,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/10-page/soal-2.png',NULL,'2026-11-19 03:52:37.813122'),
('0443818d-9f2f-4f8a-a66c-6a7a4f170510',8,59,'Pilih 1 opsi','choice','9aa6c1e0-72fb-4f47-95c7-5b16bddbee66','http://localhost:3005/uploads/soal-CIFT/Last-page/soal-3.png',NULL,'2026-11-19 03:52:37.963789'),
('015c45f9-fb4d-433f-8b5c-6ad04be71785',8,9,'Pilih yang paling menggambarkan anda','choice','5205b979-a794-4773-ae17-51523ca41107','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.653421'),
('cf98b954-936f-4897-a9b7-6d1120983ab8',2,5,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/2/soal-2.png',NULL,'2026-11-19 03:52:37.446071'),
('8958a582-acb7-4552-b820-6d8f749e5b19',10,28,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/7-page/soal-4.png',NULL,'2026-11-19 03:52:37.680997'),
('95e3bcc1-f427-45c2-b5d1-6de9b3dd04de',1,22,'Pilih yang paling menggambarkan anda','choice','95430fce-da85-4aee-90f9-6ced14f153b1','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.710371'),
('9b9226f8-7163-401d-8223-6e67d6b91d8f',3,35,'Pilih 1 opsi','choice','baf2ac00-851f-4537-9fa6-79fe71b98129','http://localhost:3005/uploads/soal-CIFT/8-page/soal-3.png','Pada bagian ini, Anda akan melihat satu kotak besar dengan kotak-kotak lebih kecil didalamnya. Anggap kotak besar tersebut sebagai kain yang berpola atau bermotif. Tugas Anda untuk memilih satu kotak dari keenam kotak disebelah kanan yang memiliki pola yang sama dengan kotak besar. Untuk soal ini jawaban yang benar adalah pilihan F.','2026-11-19 03:52:37.744689'),
('2056c07f-10f4-4eda-98cb-6fea2e47b9c3',5,46,'Pilih yang paling menggambarkan anda','choice','d4b433d3-0f56-4d8e-b09c-8eb9281b71a4','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.808307'),
('0530f8aa-d01e-4326-a19e-71b542e60e16',3,38,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/9-page/soal-3.png',NULL,'2026-11-19 03:49:42.648729'),
('33743abe-beae-4c21-8c96-744d630fe631',10,45,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/10-page/soal-5.png',NULL,'2026-11-19 03:52:37.839677'),
('cb10931d-d8a9-44fb-9fe7-750e149e1a2f',5,8,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/3-page/soal-2.png',NULL,'2026-11-19 03:49:42.374739'),
('283b36aa-492f-4214-8d9f-7753984d86d5',2,18,'Pilih 2 opsi','multi-choice','ef1ab0ea-c78a-482a-bbe4-a20690b7cca7','http://localhost:3005/uploads/soal-CIFT/5-page/soal-2.png','Pada bagian ini, saudara akan melihat 4 kotak dengan gambar-gambar, tanda atau bangun ruang didalamnya. Tugas Saudara untuk mencari dua kotak dengan gambar yang berbeda jika dibandingkan dengan ketiga kotak lainnya. Jadi pada bagian ini  Sdr diminta untuk memilih 2 jawaban pada setiap soalnya. Untuk soal ini jawaban yang benar adalah C dan E','2026-11-19 03:49:42.478804'),
('d7995090-9308-4291-bf18-78517dfe3758',4,45,'Pilih yang paling menggambarkan anda','choice','d4b433d3-0f56-4d8e-b09c-8eb9281b71a4','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.804466'),
('8d4c9b7f-0747-46fa-a828-78f863da3edf',3,44,'Pilih yang paling menggambarkan anda','choice','d4b433d3-0f56-4d8e-b09c-8eb9281b71a4','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.800674'),
('5612a74d-69f2-4734-a7a1-7901174d31ef',10,45,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/10-page/soal-5.png',NULL,'2026-11-19 03:49:42.714079'),
('eb99cc1a-bc98-4964-b0ac-7924fb12beee',9,90,'Pilih yang paling menggambarkan anda','choice','d9bea702-9ae4-4fd0-89f2-a3c061b6010a','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.980954'),
('b9665adf-3513-41e5-acaa-792512502e43',4,7,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/3-page/soal-1.png',NULL,'2026-11-19 03:52:37.466325'),
('51447b05-ff19-4dc5-a761-7bfd1c1d8269',9,60,'Pilih 1 opsi','choice','9aa6c1e0-72fb-4f47-95c7-5b16bddbee66','http://localhost:3005/uploads/soal-CIFT/Last-page/soal-4.png',NULL,'2026-11-19 03:52:37.971707'),
('b1a78fa0-1535-4468-a773-7d026ae02b4d',10,11,'Pilih yang paling menggambarkan anda','choice','5205b979-a794-4773-ae17-51523ca41107','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.661853'),
('2ab29dd5-24d8-43e8-b37e-7de68a3de19b',1,36,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/9-page/soal-1.png',NULL,'2026-11-19 03:49:42.630271'),
('eb1767b5-4dbe-4cbc-9bab-8037ffcb55f0',1,1,'Pilih 1 opsi','choice','fda9893d-7d4e-4277-a7c3-a160cbc2134d','http://localhost:3005/uploads/soal-CIFT/1-page/o-soal.png','Perhatikan kotak 1, 2, dan 3. Setiap kotak menunjukkan perubahan pola gambar. Kotak ke-4 masih kosong. Tugas Anda adalah menentukan gambar yang tepat untuk kotak ke-4 berdasarkan pola perubahan tersebut. Untuk soal nomor 1, gambar yang benar adalah pilihan C. Silhakn Anda klik pada huruf C','2026-11-19 03:52:37.406105'),
('e05e10d4-3f9c-4827-9d53-84c262764f3c',7,78,'Pilih yang paling menggambarkan anda','choice','7c8b8cd6-2175-4eda-9add-e0cc8e9c659c','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.934954'),
('1cab3c6d-2de1-469a-b73c-85bc5e316c3e',4,15,'Pilih yang paling menggambarkan anda','choice','ad9737ff-4d80-40f1-bde0-9fbd0a53c6f0','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.680097'),
('e88b7b34-f1a0-4c8a-9908-8675784f8750',2,53,'Pilih 1 opsi','choice','9aa6c1e0-72fb-4f47-95c7-5b16bddbee66','http://localhost:3005/uploads/soal-CIFT/12-page/soal-2.png',NULL,'2026-11-19 03:52:37.913394'),
('7764035f-4240-42c0-ba54-868c1d1ff381',6,9,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/3-page/soal-3.png',NULL,'2026-11-19 03:49:42.384663'),
('56254e94-9ebd-4480-ada5-89cb8829c8fb',3,6,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/2/soal-3.png',NULL,'2026-11-19 03:52:37.456655'),
('97de849a-4163-43e3-96f6-8a320f8fb018',3,24,'Pilih yang paling menggambarkan anda','choice','95430fce-da85-4aee-90f9-6ced14f153b1','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.718501'),
('92184f6c-2d53-4c53-aa0e-8ad3c6ac3776',5,76,'Pilih yang paling menggambarkan anda','choice','7c8b8cd6-2175-4eda-9add-e0cc8e9c659c','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.926924'),
('b1d6217a-6893-45f1-81ea-8f4d01997e55',2,20,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/6-page/soal-2.png',NULL,'2026-11-19 03:52:37.608539'),
('cf6da2a2-688d-43f7-a0a8-8f88a86f986b',11,29,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/7-page/soal-5.png',NULL,'2026-11-19 03:52:37.690101'),
('ec39d52b-e3dc-4a22-add0-93fde37b7e8c',2,37,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/9-page/soal-2.png',NULL,'2026-11-19 03:49:42.639132'),
('4b07c131-fff2-48b1-bdda-95f68a24de00',13,48,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/10-page/soal-8.png',NULL,'2026-11-19 03:52:37.867648'),
('c201b2e0-bdb4-4958-8064-96a219b25b67',7,38,'Pilih yang paling menggambarkan anda','choice','f9000b87-5a01-481e-9107-2558875a5c3b','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.777030'),
('ff798383-99fa-4ebf-bb79-97e0d903b58d',1,72,'Pilih yang paling menggambarkan anda','choice','7c8b8cd6-2175-4eda-9add-e0cc8e9c659c','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.911849'),
('bb197d12-65af-4f08-aad4-9879b07fa598',9,27,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/7-page/soal-3.png',NULL,'2026-11-19 03:52:37.672574'),
('54934ff2-dac4-48f1-9c36-996485d300f0',11,14,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/4-page/soal2.png',NULL,'2026-11-19 03:52:37.546951'),
('8b6fb1f1-7984-4e1d-a229-9983e9ef3dfd',1,42,'Pilih yang paling menggambarkan anda','choice','d4b433d3-0f56-4d8e-b09c-8eb9281b71a4','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.793492'),
('545dce6f-3087-474c-9f9b-9a0e965e835f',4,55,'Pilih yang paling menggambarkan anda','choice','2886d673-72de-47d8-958b-0ecdcd783a0f','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.843540'),
('a9c2cf77-04b1-4b51-a3b7-9c8bcb8e50aa',4,35,'Pilih yang paling menggambarkan anda','choice','f9000b87-5a01-481e-9107-2558875a5c3b','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.765090'),
('94a71909-14a5-4688-9adb-9cb720b6815d',5,36,'Pilih yang paling menggambarkan anda','choice','f9000b87-5a01-481e-9107-2558875a5c3b','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.769123'),
('6a507ee3-dbc1-4eeb-80db-9ff27e7b1022',1,2,'Pilih yang paling menggambarkan anda','choice','5205b979-a794-4773-ae17-51523ca41107','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.622515'),
('41860551-5530-4038-bb57-a03f965d42d6',1,19,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/6-page/soal-1.png',NULL,'2026-11-19 03:49:42.487950'),
('5c7b6be6-570a-409d-af50-a0e8b2a9227c',7,25,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/7-page/soal-1.png',NULL,'2026-11-19 03:49:42.534101'),
('9c2614ab-0df0-49a4-b71a-a39a2a3bb86f',7,28,'Pilih yang paling menggambarkan anda','choice','95430fce-da85-4aee-90f9-6ced14f153b1','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.733822'),
('f4f22e53-e3f2-4801-bcd0-a6e96ca194e0',2,34,'Pilih 1 opsi','choice','7c9e073c-1780-4e61-8a2b-9a7d6e40974e','http://localhost:3005/uploads/soal-CIFT/8-page/soal-2.png','Pada bagian ini, Anda akan melihat satu kotak besar dengan kotak-kotak lebih kecil didalamnya. Anggap kotak besar tersebut sebagai kain yang berpola atau bermotif. Tugas Anda untuk memilih satu kotak dari keenam kotak disebelah kanan yang memiliki pola yang sama dengan kotak besar. Untuk soal ini jawaban yang benar adalah pilihan C.','2026-11-19 03:49:42.611260'),
('eed97c1e-9802-456f-8f8a-a9228f409ef9',10,13,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/4-page/soal1.png',NULL,'2026-11-19 03:52:37.536093'),
('c954cc60-7793-4dfc-a12d-ac3c1e5723a3',6,24,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/6-page/soal-6.png',NULL,'2026-11-19 03:49:42.526516'),
('c7a62e81-d946-4692-b720-ac9b357be6e6',3,54,'Pilih yang paling menggambarkan anda','choice','2886d673-72de-47d8-958b-0ecdcd783a0f','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.839832'),
('2d0dae59-3c01-4a7d-8e6e-acd248f6df48',8,43,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/10-page/soal-3.png',NULL,'2026-11-19 03:52:37.821995'),
('b1eddc36-8321-40da-a16b-ae7f2ab6ee4d',2,37,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/9-page/soal-2.png',NULL,'2026-11-19 03:52:37.764702'),
('38be7d78-a364-41db-9b92-aec59b142162',8,29,'Pilih yang paling menggambarkan anda','choice','95430fce-da85-4aee-90f9-6ced14f153b1','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.737844'),
('6a7bef0c-4dc7-4f98-9679-b0fcbde966bc',2,2,'Pilih 1 opsi','choice','fda9893d-7d4e-4277-a7c3-a160cbc2134d','http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png','Perhatikan kotak 1, 2, dan 3. Setiap kotak menunjukkan perubahan pola gambar. Kotak ke-4 masih kosong. Tugas Anda adalah menentukan gambar yang tepat untuk kotak ke-4 berdasarkan pola perubahan tersebut. Untuk soal nomor ini, gambar yang benar adalah pilihan E. Silhakn Anda klik pada huruf E.','2026-11-19 03:52:37.415802'),
('18271802-f018-45fd-a000-b16505c1e57f',11,46,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/10-page/soal-6.png',NULL,'2026-11-19 03:52:37.849516'),
('f65c1cec-4c83-4030-81a9-b36630919e88',3,14,'Pilih yang paling menggambarkan anda','choice','ad9737ff-4d80-40f1-bde0-9fbd0a53c6f0','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.675208'),
('404e4898-962c-4dd6-a9be-b3744939b4e8',5,56,'Pilih 1 opsi','choice','00529a83-4397-4fc8-a99b-6781d9395936','http://localhost:3005/uploads/soal-CIFT/12-page/soal-5.png',NULL,'2026-11-19 03:49:42.807477'),
('a892b027-c387-41ad-bf25-b40c6cf2b925',10,51,'Pilih yang paling menggambarkan anda','choice','d4b433d3-0f56-4d8e-b09c-8eb9281b71a4','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.827272'),
('654e346d-05a3-4b99-8774-b673905d52c3',13,48,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/10-page/soal-8.png',NULL,'2026-11-19 03:49:42.740709'),
('bf139e45-f05f-4898-a9ee-b6841a79f1fb',6,77,'Pilih yang paling menggambarkan anda','choice','7c8b8cd6-2175-4eda-9add-e0cc8e9c659c','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.931090'),
('d83cced3-9390-4f7f-87f5-b6d63d849555',7,25,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/7-page/soal-1.png',NULL,'2026-11-19 03:52:37.648761'),
('c5290ea0-bd76-4a36-b60e-b7e9473f1345',8,43,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/10-page/soal-3.png',NULL,'2026-11-19 03:49:42.694489'),
('d025daa6-dcf5-4580-a027-b965a6ba4756',10,81,'Pilih yang paling menggambarkan anda','choice','7c8b8cd6-2175-4eda-9add-e0cc8e9c659c','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.946202'),
('aefd2ea4-1a06-4e4b-8cb0-ba4d5750e7e5',4,5,'Pilih yang paling menggambarkan anda','choice','5205b979-a794-4773-ae17-51523ca41107','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.637233'),
('87104f53-b907-4f17-9945-bb617ca6cf7e',7,88,'Pilih yang paling menggambarkan anda','choice','d9bea702-9ae4-4fd0-89f2-a3c061b6010a','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.973224'),
('ef24bbf3-de04-422f-9396-bbbe692bebde',1,1,'Pilih 1 opsi','choice','e2007ff3-64fb-48bc-a6ef-cf92eb2d6b99','http://localhost:3005/uploads/soal-CIFT/1-page/o-soal.png','Perhatikan kotak 1, 2, dan 3. Setiap kotak menunjukkan perubahan pola gambar. Kotak ke-4 masih kosong. Tugas Anda adalah menentukan gambar yang tepat untuk kotak ke-4 berdasarkan pola perubahan tersebut. Untuk soal nomor 1, gambar yang benar adalah pilihan C. Silhakn Anda klik pada huruf C','2026-11-19 03:49:42.303164'),
('60746cb2-8968-4cb4-a52d-bbdf0ab4d47f',5,26,'Pilih yang paling menggambarkan anda','choice','95430fce-da85-4aee-90f9-6ced14f153b1','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.725965'),
('6de1658b-04dc-4426-8560-bbf5a868de91',2,53,'Pilih 1 opsi','choice','00529a83-4397-4fc8-a99b-6781d9395936','http://localhost:3005/uploads/soal-CIFT/12-page/soal-2.png',NULL,'2026-11-19 03:49:42.784911'),
('b7de17e0-48cd-41cc-8f26-bc99b889184f',4,22,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/6-page/soal-4.png',NULL,'2026-11-19 03:49:42.511461'),
('88f18f0f-e0d7-4fcb-b364-bce4fa937639',2,50,'Pilih 1 opsi','choice','73b5931c-4fb7-4c3e-99c3-d3a0c5efc94d','http://localhost:3005/uploads/soal-CIFT/11-page/soal-2.png','Pada soal kedua, posisi titik berada dalam area dua buah segitiga yang berpotongan. Maka jawaban yang benar adalah D, karena posisi titik masih bisa ditempatkan dalam 2 buah segitiga.','2026-11-19 03:52:37.885779'),
('6f77220b-3bac-46ae-91c4-bd423c6da558',4,85,'Pilih yang paling menggambarkan anda','choice','d9bea702-9ae4-4fd0-89f2-a3c061b6010a','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.962470'),
('3c6d8d41-0df8-4805-89d2-bdfe419af507',6,67,'Pilih yang paling menggambarkan anda','choice','0712bf64-abd1-4e09-b105-450a4932a33e','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.889216'),
('c4914c96-a870-4ddd-a44a-beae5dbbd0f5',2,43,'Pilih yang paling menggambarkan anda','choice','d4b433d3-0f56-4d8e-b09c-8eb9281b71a4','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.797110'),
('0bc28a26-9502-4dbc-abd9-c0cd1a4c2648',1,33,'Pilih 1 opsi','choice','baf2ac00-851f-4537-9fa6-79fe71b98129','http://localhost:3005/uploads/soal-CIFT/8-page/soal-1.png','Pada bagian ini, Anda akan melihat satu kotak besar dengan kotak-kotak lebih kecil didalamnya. Anggap kotak besar tersebut sebagai kain yang berpola atau bermotif. Tugas Anda untuk memilih satu kotak dari keenam kotak disebelah kanan yang memiliki pola yang sama dengan kotak besar. Untuk soal ini jawaban yang benar adalah pilihan B.','2026-11-19 03:52:37.723739'),
('72c034d8-678c-46a8-9e5f-c3ab00885b76',3,54,'Pilih 1 opsi','choice','9aa6c1e0-72fb-4f47-95c7-5b16bddbee66','http://localhost:3005/uploads/soal-CIFT/12-page/soal-3.png',NULL,'2026-11-19 03:52:37.921455'),
('fd104ff7-1ca0-499e-8757-c3c204bd6b51',5,6,'Pilih yang paling menggambarkan anda','choice','5205b979-a794-4773-ae17-51523ca41107','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.641418'),
('8f70e777-08b8-4ea6-9df7-c63a0daacdef',1,36,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/9-page/soal-1.png',NULL,'2026-11-19 03:52:37.755411'),
('f42ab0d9-124b-46d7-ae15-c63afbc236f2',9,44,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/10-page/soal-4.png',NULL,'2026-11-19 03:49:42.703862'),
('3a464b71-a7ae-49de-88ae-c9134eda8b5e',12,47,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/10-page/soal-7.png',NULL,'2026-11-19 03:52:37.858939'),
('ca88a2fa-08c0-4a2b-9c01-ca9b205b431f',1,62,'Pilih yang paling menggambarkan anda','choice','0712bf64-abd1-4e09-b105-450a4932a33e','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.870525'),
('5274a7c1-623c-46bc-8121-cab062a53558',3,3,'Pilih 1 opsi','choice','fda9893d-7d4e-4277-a7c3-a160cbc2134d','http://localhost:3005/uploads/soal-CIFT/1-page/2-soal.png','Perhatikan kotak 1, 2, dan 3. Setiap kotak menunjukkan perubahan pola gambar. Kotak ke-4 masih kosong. Tugas Anda adalah menentukan gambar yang tepat untuk kotak ke-4 berdasarkan pola perubahan tersebut. Untuk soal nomor ini, gambar yang benar adalah pilihan E. Silhakn Anda klik pada huruf E.','2026-11-19 03:52:37.425728'),
('34523f54-3827-4b27-8514-cc897ce027a1',3,21,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/6-page/soal-3.png',NULL,'2026-11-19 03:52:37.618257'),
('d6687ca0-c343-4957-a35f-cde2305de0a6',10,13,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/4-page/soal1.png',NULL,'2026-11-19 03:49:42.431751'),
('abced56d-fc0b-4248-84e6-cf579f8c1d12',1,82,'Pilih yang paling menggambarkan anda','choice','d9bea702-9ae4-4fd0-89f2-a3c061b6010a','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.951241'),
('b103a473-cb0b-4995-a14c-cf8a246a5a65',7,68,'Pilih yang paling menggambarkan anda','choice','0712bf64-abd1-4e09-b105-450a4932a33e','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.893009'),
('47cda690-1b5a-4531-92a1-d01e041ff190',10,61,'Pilih 1 opsi','choice','00529a83-4397-4fc8-a99b-6781d9395936','http://localhost:3005/uploads/soal-CIFT/Last-page/soal-5.png',NULL,'2026-11-19 03:49:42.847240'),
('d66d3bc7-585d-401d-8d10-d0de701dab91',6,9,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/3-page/soal-3.png',NULL,'2026-11-19 03:52:37.491320'),
('fa4088dd-64b7-4991-8834-d13463988fa3',3,84,'Pilih yang paling menggambarkan anda','choice','d9bea702-9ae4-4fd0-89f2-a3c061b6010a','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.958794'),
('ba0a62b1-d41e-4b67-81a8-d378a5f90e10',6,24,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/6-page/soal-6.png',NULL,'2026-11-19 03:52:37.641063'),
('9c04ba82-814b-4c4c-8040-d54711cc189e',4,25,'Pilih yang paling menggambarkan anda','choice','95430fce-da85-4aee-90f9-6ced14f153b1','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.722335'),
('7ef17fe8-c461-40d9-8d64-d64d8eb848fa',11,14,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/4-page/soal2.png',NULL,'2026-11-19 03:49:42.441857'),
('daf2ec0c-2211-409b-a4fa-db5474195ee1',14,32,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/7-page/soal-8.png',NULL,'2026-11-19 03:52:37.714003'),
('335d8f5a-020a-47eb-8e28-dd53debae7e8',6,17,'Pilih yang paling menggambarkan anda','choice','ad9737ff-4d80-40f1-bde0-9fbd0a53c6f0','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.687811'),
('d7363a9d-c98d-4872-b0be-e0842dfcf99c',1,49,'Pilih 1 opsi','choice','254f0769-942f-4ed9-b80d-4a4b5b42c169','http://localhost:3005/uploads/soal-CIFT/11-page/soal-1.png','Pada soal pertama, posisi titik berada dalam perpotongan bentuk persegi dan lingkaran. Maka jawaban yang benar adalah C karena posisi titik masih berada dalam perpotongan persegi dan lingkaran.','2026-11-19 03:49:42.750683'),
('2f26a5c5-a091-462a-ac3a-e175faf9a22c',5,86,'Pilih yang paling menggambarkan anda','choice','d9bea702-9ae4-4fd0-89f2-a3c061b6010a','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.966068'),
('bb6f0077-ebdb-414e-884a-e18751333d76',6,47,'Pilih yang paling menggambarkan anda','choice','d4b433d3-0f56-4d8e-b09c-8eb9281b71a4','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.812004'),
('26292587-b4a9-433c-8be4-e3281ad34bb9',1,4,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/2/soal-1.png',NULL,'2026-11-19 03:49:42.331556'),
('5d17004b-96d7-482f-be61-e4ae47e4b78f',10,31,'Pilih yang paling menggambarkan anda','choice','95430fce-da85-4aee-90f9-6ced14f153b1','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.748148'),
('48cd5f3b-0d8d-40dc-9915-e4cd0299c8ee',3,74,'Pilih yang paling menggambarkan anda','choice','7c8b8cd6-2175-4eda-9add-e0cc8e9c659c','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.919462'),
('331b73db-612a-4e54-a0f6-e6ede3f5d39d',3,34,'Pilih yang paling menggambarkan anda','choice','f9000b87-5a01-481e-9107-2558875a5c3b','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.761276'),
('6b4f432a-c665-45c0-8b7a-ea7819f67ebd',9,40,'Pilih yang paling menggambarkan anda','choice','f9000b87-5a01-481e-9107-2558875a5c3b','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.784740'),
('80aaa05e-1d46-4187-bfd0-ebd882589201',1,33,'Pilih 1 opsi','choice','7c9e073c-1780-4e61-8a2b-9a7d6e40974e','http://localhost:3005/uploads/soal-CIFT/8-page/soal-1.png','Pada bagian ini, Anda akan melihat satu kotak besar dengan kotak-kotak lebih kecil didalamnya. Anggap kotak besar tersebut sebagai kain yang berpola atau bermotif. Tugas Anda untuk memilih satu kotak dari keenam kotak disebelah kanan yang memiliki pola yang sama dengan kotak besar. Untuk soal ini jawaban yang benar adalah pilihan B.','2026-11-19 03:49:42.602475'),
('482b64b2-c0c0-4a65-a87d-ec54e27771fe',10,61,'Pilih 1 opsi','choice','9aa6c1e0-72fb-4f47-95c7-5b16bddbee66','http://localhost:3005/uploads/soal-CIFT/Last-page/soal-5.png',NULL,'2026-11-19 03:52:37.979495'),
('6e41e750-4b48-4133-8323-eca4193e1a14',10,41,'Pilih yang paling menggambarkan anda','choice','f9000b87-5a01-481e-9107-2558875a5c3b','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.788439'),
('98419f01-eb45-4fd5-8c4d-ee96a0145169',8,26,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/7-page/soal-2.png',NULL,'2026-11-19 03:49:42.543077'),
('4f3ddae3-8f34-4d4a-8eb2-eeb7e45987d6',8,59,'Pilih yang paling menggambarkan anda','choice','2886d673-72de-47d8-958b-0ecdcd783a0f','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.858140'),
('68f4965a-ae16-4718-9f16-ef75b327af7b',4,22,'Pilih 2 opsi','multi-choice','cb18977b-bea0-49f3-8b36-ecc13e808104','http://localhost:3005/uploads/soal-CIFT/6-page/soal-4.png',NULL,'2026-11-19 03:52:37.625937'),
('d21a4743-ed73-4800-8311-f392d6e6a113',2,83,'Pilih yang paling menggambarkan anda','choice','d9bea702-9ae4-4fd0-89f2-a3c061b6010a','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.954956'),
('ec3d1ee4-4631-497d-8495-f5481efb0c48',13,31,'Pilih 2 opsi','multi-choice','585d1903-f295-4c48-9143-72810a2aca28','http://localhost:3005/uploads/soal-CIFT/7-page/soal-7.png',NULL,'2026-11-19 03:49:42.584710'),
('ef4fc361-a5a5-4972-9688-f570d3525341',6,41,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/10-page/soal-1.png',NULL,'2026-11-19 03:52:37.803772'),
('ae2aa88e-0a5f-4c72-8177-f59f068d21a9',10,21,'Pilih yang paling menggambarkan anda','choice','ad9737ff-4d80-40f1-bde0-9fbd0a53c6f0','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.705032'),
('d2d53982-11f2-4511-815c-f67afd54d42c',6,57,'Pilih yang paling menggambarkan anda','choice','2886d673-72de-47d8-958b-0ecdcd783a0f','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.850787'),
('be84690e-5363-4079-a285-f77e7803c694',9,12,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/3-page/soal-6.png',NULL,'2026-11-19 03:49:42.420913'),
('dd7351da-2a2a-4d99-b9f2-fa0d1651f483',2,34,'Pilih 1 opsi','choice','baf2ac00-851f-4537-9fa6-79fe71b98129','http://localhost:3005/uploads/soal-CIFT/8-page/soal-2.png','Pada bagian ini, Anda akan melihat satu kotak besar dengan kotak-kotak lebih kecil didalamnya. Anggap kotak besar tersebut sebagai kain yang berpola atau bermotif. Tugas Anda untuk memilih satu kotak dari keenam kotak disebelah kanan yang memiliki pola yang sama dengan kotak besar. Untuk soal ini jawaban yang benar adalah pilihan C.','2026-11-19 03:52:37.735190'),
('7010d43b-e937-4543-9748-fc999d08abdb',6,7,'Pilih yang paling menggambarkan anda','choice','5205b979-a794-4773-ae17-51523ca41107','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.645179'),
('5f582784-68ab-4b21-82dd-fcd1ab96c9aa',6,57,'Pilih 1 opsi','choice','9aa6c1e0-72fb-4f47-95c7-5b16bddbee66','http://localhost:3005/uploads/soal-CIFT/Last-page/soal-1.png',NULL,'2026-11-19 03:52:37.948256'),
('0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b',8,11,'Pilih 1 opsi','choice','02bf730e-d156-4eb0-9f44-c08f026f370c','http://localhost:3005/uploads/soal-CIFT/3-page/soal-5.png',NULL,'2026-11-19 03:52:37.515732'),
('39370496-5d6b-4b84-9c51-fd53b5b0081c',7,42,'Pilih 1 opsi','choice','866030ca-e859-4c78-aeae-d4785759513b','http://localhost:3005/uploads/soal-CIFT/10-page/soal-2.png',NULL,'2026-11-19 03:49:42.685524'),
('7706b48e-6927-4c36-97b2-fd8a9a4c9d05',8,49,'Pilih yang paling menggambarkan anda','choice','d4b433d3-0f56-4d8e-b09c-8eb9281b71a4','localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',NULL,'2026-11-19 03:49:45.819626'),
('1eec08b1-2e0f-476f-9f78-fd8fbeb756cb',8,11,'Pilih 1 opsi','choice','7c6a870f-0897-43fa-ae42-2920e327ce9e','http://localhost:3005/uploads/soal-CIFT/3-page/soal-5.png',NULL,'2026-11-19 03:49:42.410141'),
('91302d72-5bcf-45ab-9741-ffac9320d62c',9,44,'Pilih 1 opsi','choice','b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58','http://localhost:3005/uploads/soal-CIFT/10-page/soal-4.png',NULL,'2026-11-19 03:52:37.830837');
/*!40000 ALTER TABLE `questions` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `results`
--

DROP TABLE IF EXISTS `results`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `results` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `takerId` int(11) NOT NULL,
  `surveyId` int(11) NOT NULL,
  `results` longtext NOT NULL,
  `timeToFinish` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_resultsUser` (`takerId`),
  KEY `FK_resultsSurvey` (`surveyId`),
  CONSTRAINT `FK_resultsSurvey` FOREIGN KEY (`surveyId`) REFERENCES `surveys` (`id`) ON DELETE CASCADE,
  CONSTRAINT `FK_resultsUser` FOREIGN KEY (`takerId`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `results`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `results` WRITE;
/*!40000 ALTER TABLE `results` DISABLE KEYS */;
INSERT INTO `results` VALUES
(3,4,1,'[{\"questionChoiceId\":5},{\"questionChoiceId\":10},{\"questionChoiceId\":15},{\"questionChoiceId\":21},{\"questionChoiceId\":27},{\"questionChoiceId\":33},{\"questionChoiceId\":39},{\"questionChoiceId\":45},{\"questionChoiceId\":51},{\"questionChoiceId\":57},{\"questionChoiceId\":63},{\"questionChoiceId\":69},{\"questionChoiceId\":75},{\"questionChoiceId\":81},{\"questionChoiceId\":87},{\"questionChoiceId\":93},{\"questionChoiceId\":179},{\"questionChoiceId\":185},{\"questionChoiceId\":191},{\"questionChoiceId\":197},{\"questionChoiceId\":203},{\"questionChoiceId\":209},{\"questionChoiceId\":215},{\"questionChoiceId\":221},{\"questionChoiceId\":227},{\"questionChoiceId\":233},{\"questionChoiceId\":239},{\"questionChoiceId\":245},{\"questionChoiceId\":251},{\"questionChoiceId\":257},{\"questionChoiceId\":263},{\"questionChoiceId\":269},{\"questionChoiceId\":274},{\"questionChoiceId\":279},{\"questionChoiceId\":284},{\"questionChoiceId\":289},{\"questionChoiceId\":294},{\"questionChoiceId\":299},{\"questionChoiceId\":304},{\"questionChoiceId\":309},{\"questionChoiceId\":314},{\"questionChoiceId\":319},{\"questionChoiceId\":324},{\"questionChoiceId\":329},{\"questionChoiceId\":334},{\"questionChoiceId\":97},{\"questionChoiceId\":98},{\"questionChoiceId\":102},{\"questionChoiceId\":103},{\"questionChoiceId\":107},{\"questionChoiceId\":108},{\"questionChoiceId\":112},{\"questionChoiceId\":113},{\"questionChoiceId\":117},{\"questionChoiceId\":118},{\"questionChoiceId\":122},{\"questionChoiceId\":123},{\"questionChoiceId\":127},{\"questionChoiceId\":128},{\"questionChoiceId\":132},{\"questionChoiceId\":133},{\"questionChoiceId\":137},{\"questionChoiceId\":138},{\"questionChoiceId\":142},{\"questionChoiceId\":143},{\"questionChoiceId\":147},{\"questionChoiceId\":148},{\"questionChoiceId\":152},{\"questionChoiceId\":153},{\"questionChoiceId\":157},{\"questionChoiceId\":158},{\"questionChoiceId\":162},{\"questionChoiceId\":163},{\"questionChoiceId\":167},{\"questionChoiceId\":168},{\"questionChoiceId\":172},{\"questionChoiceId\":173}]',10),
(5,4,2,'[{\"questionChoiceId\":336},{\"questionChoiceId\":338},{\"questionChoiceId\":340},{\"questionChoiceId\":342},{\"questionChoiceId\":344},{\"questionChoiceId\":346},{\"questionChoiceId\":348},{\"questionChoiceId\":350},{\"questionChoiceId\":352},{\"questionChoiceId\":354},{\"questionChoiceId\":356},{\"questionChoiceId\":358},{\"questionChoiceId\":360},{\"questionChoiceId\":362},{\"questionChoiceId\":364},{\"questionChoiceId\":366},{\"questionChoiceId\":368},{\"questionChoiceId\":370},{\"questionChoiceId\":372},{\"questionChoiceId\":374},{\"questionChoiceId\":376},{\"questionChoiceId\":378},{\"questionChoiceId\":380},{\"questionChoiceId\":382},{\"questionChoiceId\":384},{\"questionChoiceId\":386},{\"questionChoiceId\":388},{\"questionChoiceId\":390},{\"questionChoiceId\":392},{\"questionChoiceId\":394},{\"questionChoiceId\":396},{\"questionChoiceId\":398},{\"questionChoiceId\":400},{\"questionChoiceId\":402},{\"questionChoiceId\":404},{\"questionChoiceId\":406},{\"questionChoiceId\":408},{\"questionChoiceId\":410},{\"questionChoiceId\":412},{\"questionChoiceId\":414},{\"questionChoiceId\":416},{\"questionChoiceId\":418},{\"questionChoiceId\":420},{\"questionChoiceId\":422},{\"questionChoiceId\":424},{\"questionChoiceId\":426},{\"questionChoiceId\":428},{\"questionChoiceId\":430},{\"questionChoiceId\":432},{\"questionChoiceId\":434},{\"questionChoiceId\":436},{\"questionChoiceId\":438},{\"questionChoiceId\":440},{\"questionChoiceId\":442},{\"questionChoiceId\":444},{\"questionChoiceId\":446},{\"questionChoiceId\":448},{\"questionChoiceId\":450},{\"questionChoiceId\":452},{\"questionChoiceId\":454},{\"questionChoiceId\":456},{\"questionChoiceId\":458},{\"questionChoiceId\":460},{\"questionChoiceId\":462},{\"questionChoiceId\":464},{\"questionChoiceId\":466},{\"questionChoiceId\":468},{\"questionChoiceId\":470},{\"questionChoiceId\":472},{\"questionChoiceId\":474},{\"questionChoiceId\":476},{\"questionChoiceId\":478},{\"questionChoiceId\":480},{\"questionChoiceId\":482},{\"questionChoiceId\":484},{\"questionChoiceId\":486},{\"questionChoiceId\":488},{\"questionChoiceId\":490},{\"questionChoiceId\":492},{\"questionChoiceId\":494},{\"questionChoiceId\":496},{\"questionChoiceId\":498},{\"questionChoiceId\":500},{\"questionChoiceId\":502},{\"questionChoiceId\":504},{\"questionChoiceId\":506},{\"questionChoiceId\":508},{\"questionChoiceId\":510},{\"questionChoiceId\":512},{\"questionChoiceId\":514},{\"questionChoiceId\":516}]',18),
(8,7,1,'[{\"questionChoiceId\":5},{\"questionChoiceId\":10},{\"questionChoiceId\":15},{\"questionChoiceId\":21},{\"questionChoiceId\":27},{\"questionChoiceId\":33},{\"questionChoiceId\":39},{\"questionChoiceId\":45},{\"questionChoiceId\":51},{\"questionChoiceId\":57},{\"questionChoiceId\":63},{\"questionChoiceId\":69},{\"questionChoiceId\":75},{\"questionChoiceId\":81},{\"questionChoiceId\":87},{\"questionChoiceId\":93},{\"questionChoiceId\":179},{\"questionChoiceId\":185},{\"questionChoiceId\":191},{\"questionChoiceId\":197},{\"questionChoiceId\":203},{\"questionChoiceId\":209},{\"questionChoiceId\":215},{\"questionChoiceId\":221},{\"questionChoiceId\":227},{\"questionChoiceId\":233},{\"questionChoiceId\":239},{\"questionChoiceId\":245},{\"questionChoiceId\":251},{\"questionChoiceId\":257},{\"questionChoiceId\":263},{\"questionChoiceId\":269},{\"questionChoiceId\":274},{\"questionChoiceId\":279},{\"questionChoiceId\":284},{\"questionChoiceId\":289},{\"questionChoiceId\":294},{\"questionChoiceId\":299},{\"questionChoiceId\":304},{\"questionChoiceId\":309},{\"questionChoiceId\":314},{\"questionChoiceId\":319},{\"questionChoiceId\":324},{\"questionChoiceId\":329},{\"questionChoiceId\":334},{\"questionChoiceId\":98},{\"questionChoiceId\":97},{\"questionChoiceId\":103},{\"questionChoiceId\":102},{\"questionChoiceId\":108},{\"questionChoiceId\":107},{\"questionChoiceId\":113},{\"questionChoiceId\":112},{\"questionChoiceId\":118},{\"questionChoiceId\":117},{\"questionChoiceId\":123},{\"questionChoiceId\":122},{\"questionChoiceId\":128},{\"questionChoiceId\":127},{\"questionChoiceId\":133},{\"questionChoiceId\":132},{\"questionChoiceId\":138},{\"questionChoiceId\":137},{\"questionChoiceId\":143},{\"questionChoiceId\":142},{\"questionChoiceId\":148},{\"questionChoiceId\":147},{\"questionChoiceId\":153},{\"questionChoiceId\":152},{\"questionChoiceId\":158},{\"questionChoiceId\":157},{\"questionChoiceId\":163},{\"questionChoiceId\":162},{\"questionChoiceId\":168},{\"questionChoiceId\":167},{\"questionChoiceId\":173},{\"questionChoiceId\":172}]',110),
(9,7,2,'[{\"questionChoiceId\":336},{\"questionChoiceId\":338},{\"questionChoiceId\":340},{\"questionChoiceId\":342},{\"questionChoiceId\":344},{\"questionChoiceId\":346},{\"questionChoiceId\":348},{\"questionChoiceId\":350},{\"questionChoiceId\":352},{\"questionChoiceId\":354},{\"questionChoiceId\":356},{\"questionChoiceId\":358},{\"questionChoiceId\":360},{\"questionChoiceId\":362},{\"questionChoiceId\":364},{\"questionChoiceId\":366},{\"questionChoiceId\":368},{\"questionChoiceId\":370},{\"questionChoiceId\":372},{\"questionChoiceId\":374},{\"questionChoiceId\":376},{\"questionChoiceId\":378},{\"questionChoiceId\":380},{\"questionChoiceId\":382},{\"questionChoiceId\":384},{\"questionChoiceId\":386},{\"questionChoiceId\":388},{\"questionChoiceId\":390},{\"questionChoiceId\":392},{\"questionChoiceId\":394},{\"questionChoiceId\":396},{\"questionChoiceId\":398},{\"questionChoiceId\":400},{\"questionChoiceId\":402},{\"questionChoiceId\":404},{\"questionChoiceId\":406},{\"questionChoiceId\":408},{\"questionChoiceId\":410},{\"questionChoiceId\":412},{\"questionChoiceId\":414},{\"questionChoiceId\":416},{\"questionChoiceId\":418},{\"questionChoiceId\":420},{\"questionChoiceId\":422},{\"questionChoiceId\":424},{\"questionChoiceId\":426},{\"questionChoiceId\":428},{\"questionChoiceId\":430},{\"questionChoiceId\":432},{\"questionChoiceId\":434},{\"questionChoiceId\":436},{\"questionChoiceId\":438},{\"questionChoiceId\":440},{\"questionChoiceId\":442},{\"questionChoiceId\":444},{\"questionChoiceId\":446},{\"questionChoiceId\":448},{\"questionChoiceId\":450},{\"questionChoiceId\":452},{\"questionChoiceId\":454},{\"questionChoiceId\":456},{\"questionChoiceId\":458},{\"questionChoiceId\":460},{\"questionChoiceId\":462},{\"questionChoiceId\":464},{\"questionChoiceId\":466},{\"questionChoiceId\":468},{\"questionChoiceId\":470},{\"questionChoiceId\":472},{\"questionChoiceId\":474},{\"questionChoiceId\":476},{\"questionChoiceId\":478},{\"questionChoiceId\":480},{\"questionChoiceId\":482},{\"questionChoiceId\":484},{\"questionChoiceId\":486},{\"questionChoiceId\":488},{\"questionChoiceId\":490},{\"questionChoiceId\":492},{\"questionChoiceId\":494},{\"questionChoiceId\":496},{\"questionChoiceId\":498},{\"questionChoiceId\":500},{\"questionChoiceId\":502},{\"questionChoiceId\":504},{\"questionChoiceId\":506},{\"questionChoiceId\":508},{\"questionChoiceId\":510},{\"questionChoiceId\":512},{\"questionChoiceId\":514},{\"questionChoiceId\":516}]',22);
/*!40000 ALTER TABLE `results` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `resultId` int(11) NOT NULL,
  `testDate` date DEFAULT NULL,
  `jumlahBenar` int(11) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `IQscore` int(11) DEFAULT NULL,
  `scale` int(11) DEFAULT NULL,
  `keterangan` enum('Disarankan','Dipertimbangkan','Tidak disarankan') DEFAULT NULL,
  `timeToFinish` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_reviewResult` (`resultId`),
  CONSTRAINT `FK_reviewResult` FOREIGN KEY (`resultId`) REFERENCES `results` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
INSERT INTO `reviews` VALUES
(2,3,'2026-11-19',14,'Dibawah rata-rata',75,2,'Tidak disarankan',28),
(4,8,'2026-11-19',14,'Dibawah rata-rata',75,2,'Tidak disarankan',132);
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `sections`
--

DROP TABLE IF EXISTS `sections`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `sections` (
  `id` uuid NOT NULL DEFAULT uuid(),
  `time` int(11) DEFAULT NULL,
  `stage` varchar(255) DEFAULT NULL,
  `surveyId` int(11) DEFAULT NULL,
  `created_at` timestamp(6) NOT NULL DEFAULT current_timestamp(6),
  PRIMARY KEY (`id`),
  KEY `FK_sectionSurvey` (`surveyId`),
  CONSTRAINT `FK_sectionSurvey` FOREIGN KEY (`surveyId`) REFERENCES `surveys` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sections`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `sections` WRITE;
/*!40000 ALTER TABLE `sections` DISABLE KEYS */;
INSERT INTO `sections` VALUES
('2886d673-72de-47d8-958b-0ecdcd783a0f',200,'quiz',2,'2026-11-19 03:49:45.830815'),
('f9000b87-5a01-481e-9107-2558875a5c3b',200,'quiz',2,'2026-11-19 03:49:45.752531'),
('7c6a870f-0897-43fa-ae42-2920e327ce9e',180,'quiz',1,'2026-11-19 03:49:42.330288'),
('91f0af2f-39ec-48c0-addb-2ab1ebd6b779',300,'instruction',2,'2026-11-19 03:49:45.613991'),
('0712bf64-abd1-4e09-b105-450a4932a33e',200,'quiz',2,'2026-11-19 03:49:45.869301'),
('254f0769-942f-4ed9-b80d-4a4b5b42c169',NULL,'instruction',1,'2026-11-19 03:49:42.749381'),
('5205b979-a794-4773-ae17-51523ca41107',200,'quiz',2,'2026-11-19 03:49:45.620871'),
('c563d1ab-63ee-44f6-aacb-554cd793c609',NULL,'instruction',3,'2026-11-19 03:52:37.575421'),
('9aa6c1e0-72fb-4f47-95c7-5b16bddbee66',150,'quiz',3,'2026-11-19 03:52:37.903686'),
('00529a83-4397-4fc8-a99b-6781d9395936',150,'quiz',1,'2026-11-19 03:49:42.775692'),
('95430fce-da85-4aee-90f9-6ced14f153b1',200,'quiz',2,'2026-11-19 03:49:45.708941'),
('585d1903-f295-4c48-9143-72810a2aca28',240,'quiz',1,'2026-11-19 03:49:42.486626'),
('baf2ac00-851f-4537-9fa6-79fe71b98129',NULL,'instruction',3,'2026-11-19 03:52:37.721684'),
('d4b433d3-0f56-4d8e-b09c-8eb9281b71a4',200,'quiz',2,'2026-11-19 03:49:45.792220'),
('7c9e073c-1780-4e61-8a2b-9a7d6e40974e',NULL,'instruction',1,'2026-11-19 03:49:42.601025'),
('ad9737ff-4d80-40f1-bde0-9fbd0a53c6f0',200,'quiz',2,'2026-11-19 03:49:45.665742'),
('fda9893d-7d4e-4277-a7c3-a160cbc2134d',300,'instruction',3,'2026-11-19 03:52:37.404246'),
('ef1ab0ea-c78a-482a-bbe4-a20690b7cca7',NULL,'instruction',1,'2026-11-19 03:49:42.469567'),
('d9bea702-9ae4-4fd0-89f2-a3c061b6010a',200,'quiz',2,'2026-11-19 03:49:45.949971'),
('b1e77a8e-1fcf-4bb5-a170-bb2ccf4b8c58',180,'quiz',3,'2026-11-19 03:52:37.753812'),
('02bf730e-d156-4eb0-9f44-c08f026f370c',180,'quiz',3,'2026-11-19 03:52:37.433807'),
('e2007ff3-64fb-48bc-a6ef-cf92eb2d6b99',300,'instruction',1,'2026-11-19 03:49:42.301131'),
('73b5931c-4fb7-4c3e-99c3-d3a0c5efc94d',NULL,'instruction',3,'2026-11-19 03:52:37.876373'),
('866030ca-e859-4c78-aeae-d4785759513b',180,'quiz',1,'2026-11-19 03:49:42.629021'),
('7c8b8cd6-2175-4eda-9add-e0cc8e9c659c',200,'quiz',2,'2026-11-19 03:49:45.910570'),
('cb18977b-bea0-49f3-8b36-ecc13e808104',240,'quiz',3,'2026-11-19 03:52:37.594437');
/*!40000 ALTER TABLE `sections` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `surveys`
--

DROP TABLE IF EXISTS `surveys`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `surveys` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `startDate` date DEFAULT NULL,
  `endDate` date DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `surveys`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `surveys` WRITE;
/*!40000 ALTER TABLE `surveys` DISABLE KEYS */;
INSERT INTO `surveys` VALUES
(1,'CIFT','ACAB','2024-01-01','2024-12-31'),
(2,'PAPI KOSTICK','ACAB','2024-01-01','2024-12-31'),
(3,'CIFT','ACAB','2024-01-01','2024-12-31');
/*!40000 ALTER TABLE `surveys` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `jenisKelamin` enum('Laki-laki','Perempuan') DEFAULT NULL,
  `education` varchar(255) DEFAULT NULL,
  `clientId` int(11) DEFAULT NULL,
  `positionId` int(11) DEFAULT NULL,
  `DoB` date DEFAULT NULL,
  `PoB` varchar(255) DEFAULT NULL,
  `role` enum('admin','super_admin','user') DEFAULT NULL,
  `status` enum('unverified','verified') DEFAULT NULL,
  `profileImage` varchar(255) DEFAULT NULL,
  `verificationImage` longtext DEFAULT NULL,
  `violations` int(11) DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `FK_userPosition` (`positionId`),
  KEY `FK_positionClient` (`clientId`),
  CONSTRAINT `FK_positionClient` FOREIGN KEY (`clientId`) REFERENCES `clientpersada` (`id`) ON DELETE SET NULL,
  CONSTRAINT `FK_userPosition` FOREIGN KEY (`positionId`) REFERENCES `positionrules` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES
(1,'test','test@gmail.com','$2b$10$l6Fa0BmOzziVHb/xPHOwHeXfNzV5DBUdiwgpzX.bt5/sCdCUlB8/S','Laki-laki','S1',NULL,NULL,'2013-02-12','Jakarta','super_admin','verified','',NULL,0),
(2,'testadmin','admin@gmail.com','$2b$10$l6Fa0BmOzziVHb/xPHOwHeXfNzV5DBUdiwgpzX.bt5/sCdCUlB8/S','Perempuan','S2',NULL,NULL,'2013-02-12','Jakarta','admin','verified','',NULL,0),
(4,'affan','m.affanfahrozi@protonmail.com','$2b$10$vaFoGQlbrNm1R9AlZLcyA.kCwctXMVCuiUcMuLfF.YnJwNDHcsX7u','Laki-laki','S1',1,1,'2026-11-04','jakarta','user','verified','https://placehold.co/100x100',NULL,0),
(7,'Affan','m.affanfahrozi@gmail.com','$2b$10$yUOkAnSQ9NWx3VvZRFWIX.19WSXXWHQ2eKy/bz8l7o2jfe7.xqPpK','Laki-laki','S1',1,1,'2026-11-05','jakarayay','user','verified','https://placehold.co/100x100',NULL,0);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-11-19 16:47:59
