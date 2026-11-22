BEGIN;

-- -----------------------------------------------------
-- TABLE: cientpersada
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `clientpersada` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `clientName` varchar(255) DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 2 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: positionrules
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `positionrules` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `positionName` varchar(255) DEFAULT NULL,
    `positionDesc` text DEFAULT NULL,
    `positionRole` enum('Leader', 'Staff', 'Other') DEFAULT NULL,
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
) ENGINE = InnoDB AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: users
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `name` varchar(255) DEFAULT NULL,
    `email` varchar(255) DEFAULT NULL,
    `password` varchar(255) DEFAULT NULL,
    `jenisKelamin` enum('Laki-laki', 'Perempuan') DEFAULT NULL,
    `education` varchar(255) DEFAULT NULL,
    `clientId` int(11) DEFAULT NULL,
    `positionId` int(11) DEFAULT NULL,
    `DoB` date DEFAULT NULL,
    `PoB` varchar(255) DEFAULT NULL,
    `role` enum(
        'admin',
        'super_admin',
        'user'
    ) DEFAULT NULL,
    `status` enum('unverified', 'verified') DEFAULT NULL,
    `profileImage` varchar(255) DEFAULT NULL,
    `verificationImage` longtext DEFAULT NULL,
    `violations` int(11) DEFAULT 0,
    PRIMARY KEY (`id`),
    UNIQUE KEY `email` (`email`),
    KEY `FK_userPosition` (`positionId`),
    KEY `FK_positionClient` (`clientId`),
    CONSTRAINT `FK_positionClient` FOREIGN KEY (`clientId`) REFERENCES `clientpersada` (`id`) ON DELETE SET NULL,
    CONSTRAINT `FK_userPosition` FOREIGN KEY (`positionId`) REFERENCES `positionrules` (`id`) ON DELETE SET NULL
) ENGINE = InnoDB AUTO_INCREMENT = 8 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: surveys
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `surveys` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `title` varchar(255) DEFAULT NULL,
    `description` text DEFAULT NULL,
    `startDate` date DEFAULT NULL,
    `endDate` date DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: sections
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `sections` (
    `id` uuid NOT NULL DEFAULT uuid(),
    `time` int(11) DEFAULT NULL,
    `stage` varchar(255) DEFAULT NULL,
    `surveyId` int(11) DEFAULT NULL,
    `created_at` timestamp(6) NOT NULL DEFAULT current_timestamp(6),
    PRIMARY KEY (`id`),
    KEY `FK_sectionSurvey` (`surveyId`),
    CONSTRAINT `FK_sectionSurvey` FOREIGN KEY (`surveyId`) REFERENCES `surveys` (`id`) ON DELETE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: questions
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `questions` (
    `id` uuid NOT NULL DEFAULT uuid(),
    `noSoal` int(11) DEFAULT NULL,
    `noSoalOverall` int(11) DEFAULT NULL,
    `questionText` varchar(255) DEFAULT NULL,
    `questionType` enum(
        'choice',
        'essay',
        'multi-choice'
    ) DEFAULT NULL,
    `sectionId` uuid DEFAULT NULL,
    `imagePath` longtext DEFAULT NULL,
    `questionInstructions` text DEFAULT NULL,
    `created_at` timestamp(6) NOT NULL DEFAULT current_timestamp(6),
    PRIMARY KEY (`id`),
    KEY `FK_questionSection` (`sectionId`),
    CONSTRAINT `FK_questionSection` FOREIGN KEY (`sectionId`) REFERENCES `sections` (`id`) ON DELETE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: questionchoices
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `questionchoices` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `choiceText` varchar(255) DEFAULT NULL,
    `questionId` uuid DEFAULT NULL,
    `status` int(11) DEFAULT NULL,
    `imagePath` longtext DEFAULT NULL,
    `created_at` timestamp(6) NOT NULL DEFAULT current_timestamp(6),
    PRIMARY KEY (`id`),
    KEY `questionId` (`questionId`),
    CONSTRAINT `1` FOREIGN KEY (`questionId`) REFERENCES `questions` (`id`) ON DELETE CASCADE
) ENGINE = InnoDB AUTO_INCREMENT = 851 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: answers
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `answers` (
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
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: answerchoices
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `answerchoices` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `takerId` int(11) NOT NULL,
    `questionChoiceId` int(11) NOT NULL,
    PRIMARY KEY (`id`),
    KEY `FK_answerChoiceUser` (`takerId`),
    KEY `FK_ACQC` (`questionChoiceId`),
    CONSTRAINT `FK_ACQC` FOREIGN KEY (`questionChoiceId`) REFERENCES `questionchoices` (`id`) ON DELETE CASCADE,
    CONSTRAINT `FK_answerChoiceUser` FOREIGN KEY (`takerId`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE = InnoDB AUTO_INCREMENT = 754 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: results
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `results` (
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
) ENGINE = InnoDB AUTO_INCREMENT = 10 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: reviews
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `reviews` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `resultId` int(11) NOT NULL,
    `testDate` date DEFAULT NULL,
    `jumlahBenar` int(11) DEFAULT NULL,
    `description` varchar(255) DEFAULT NULL,
    `IQscore` int(11) DEFAULT NULL,
    `scale` int(11) DEFAULT NULL,
    `keterangan` enum(
        'Disarankan',
        'Dipertimbangkan',
        'Tidak disarankan'
    ) DEFAULT NULL,
    `timeToFinish` int(11) DEFAULT NULL,
    PRIMARY KEY (`id`),
    KEY `FK_reviewResult` (`resultId`),
    CONSTRAINT `FK_reviewResult` FOREIGN KEY (`resultId`) REFERENCES `results` (`id`) ON DELETE CASCADE
) ENGINE = InnoDB AUTO_INCREMENT = 5 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: kostickresults
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `kostickresults` (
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
) ENGINE = InnoDB AUTO_INCREMENT = 6 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: positionconditions
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `positionconditions` (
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
) ENGINE = InnoDB AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: otpCodes
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `otpCodes` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `email` varchar(255) DEFAULT NULL,
    `otpCode` varchar(6) DEFAULT NULL,
    `created_at` timestamp NULL DEFAULT current_timestamp(),
    `expires_at` timestamp NULL DEFAULT NULL,
    `is_verified` tinyint(1) DEFAULT 0,
    PRIMARY KEY (`id`),
    KEY `idx_email` (`email`),
    KEY `idx_expires` (`expires_at`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: modulInfo
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `modulInfo` (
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
) ENGINE = InnoDB AUTO_INCREMENT = 3 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- TABLE: migrations
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `migrations` (
    `id` int(11) NOT NULL AUTO_INCREMENT,
    `name` varchar(255) NOT NULL,
    `executed_at` timestamp NULL DEFAULT current_timestamp(),
    PRIMARY KEY (`id`),
    UNIQUE KEY `name` (`name`)
) ENGINE = InnoDB AUTO_INCREMENT = 17 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;