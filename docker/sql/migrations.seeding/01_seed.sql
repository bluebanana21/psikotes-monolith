-- =====================================================
-- CLIENT PERSADA
-- =====================================================

INSERT INTO
    clientpersada (id, clientName)
VALUES (1, 'Microsoft');

-- -----------------------------------------------------

-- =====================================================
-- POSITION RULES
-- =====================================================

INSERT INTO
    positionrules (
        id,
        positionName,
        positionDesc,
        positionRole,
        KUStandard,
        DTStandard,
        GStandard,
        LStandard,
        IStandard,
        TStandard,
        VStandard,
        SStandard,
        RStandard,
        DStandard,
        CStandard,
        EStandard,
        NStandard,
        AStandard,
        PStandard,
        XStandard,
        BStandard,
        OStandard,
        ZStandard,
        KStandard,
        FStandard,
        WStandard
    )
VALUES (
        1,
        'Leader',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        'Leader',
        2,
        3,
        3,
        4,
        1,
        6,
        2,
        4,
        3,
        8,
        8,
        4,
        2,
        3,
        5,
        3,
        1,
        1,
        2,
        3,
        4,
        5
    ),
    (
        2,
        'Staff',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        'Staff',
        3,
        1,
        1,
        3,
        4,
        2,
        4,
        1,
        2,
        4,
        2,
        3,
        4,
        3,
        3,
        4,
        6,
        3,
        2,
        4,
        4,
        5
    );

-- -----------------------------------------------------

-- =====================================================
-- POSITION CONDITIONS
-- =====================================================

INSERT INTO
    positionconditions (
        id,
        positionId,
        DS1,
        DS2,
        DI1,
        DI2,
        TD1,
        TD2
    )
VALUES (
        1,
        1,
        'G > 2',
        'L <= 2 ',
        'I > 1 and T > 1',
        'V <= 5 ',
        'K < 3 or dayaTangkap < 3',
        'unmetStandards > 5'
    ),
    (
        2,
        2,
        'kecerdasanUmum == 2',
        'kecerdasanUmum == 2',
        'kecerdasanUmum > 10',
        'kecerdasanUmum > 10',
        'kecerdasanUmum > 10',
        'kecerdasanUmum > 10'
    );

-- -----------------------------------------------------

-- =====================================================
-- SURVEYS
-- =====================================================

INSERT INTO
    users (
        id,
        name,
        email,
        password,
        jenisKelamin,
        education,
        clientId,
        positionId,
        DoB,
        PoB,
        role,
        status,
        profileImage,
        verificationImage,
        violations
    )
VALUES (
        1,
        'test',
        'test@gmail.com',
        '$2b$10$1qePhusT9SGZvCWGW7gBk.e8pJU2PY.DogvRRKqaC2CeD/6w3rPqO',
        'Laki-laki',
        'S1',
        NULL,
        NULL,
        '2013-02-12',
        'Jakarta',
        'super_admin',
        'verified',
        '',
        NULL,
        0
    ),
    (
        2,
        'testadmin',
        'admin@gmail.com',
        '$2b$10$1qePhusT9SGZvCWGW7gBk.e8pJU2PY.DogvRRKqaC2CeD/6w3rPqO',
        'Perempuan',
        'S2',
        NULL,
        NULL,
        '2013-02-12',
        'Jakarta',
        'admin',
        'verified',
        '',
        NULL,
        0
    );

-- -----------------------------------------------------

-- =====================================================
-- SURVEYS
-- =====================================================
INSERT INTO
    surveys (
        id,
        title,
        description,
        startDate,
        endDate
    )
VALUES (
        1,
        'CIFT',
        'ACAB',
        '2024-01-01',
        '2024-12-31'
    );

INSERT INTO
    surveys (
        id,
        title,
        description,
        startDate,
        endDate
    )
VALUES (
        2,
        'PAPI KOSTICK',
        'ACAB',
        '2024-01-01',
        '2024-12-31'
    );

-- -----------------------------------------------------

-- =====================================================
-- MODUL INFO
-- =====================================================
INSERT INTO
    modulInfo (
        id,
        title,
        description,
        tujuanAssessment,
        elemOfMeasurement,
        measuredCapabilities,
        waktuPengerjaan,
        jumlahSoal,
        quizId
    )
VALUES (
        1,
        'Cognitive Ability Test',
        '  Tes ini akan terdiri dari 4 bagian. Sebelum setiap bagian dimulai, akan ada petunjuk dan contoh untuk mengerjakannya. Setiap bagian akan memiliki batas waktu yang berbeda-beda. Waktu tidak akan diinformasikan. Untuk itu, bekerjalah secara cepat dan tepat dan pastikan memulai tes setelah memahami petunjuk dan contoh mengerjakannya.',
        'Cognitive Ability bertujuan untuk mengukur kecerdasan umum dan kemampuan Cognitive',
        '1. Kemampuan berpikir abstrak 2. Penalaran logis nonverbal 3. Pola, bentuk, dan hubungan visual',
        NULL,
        40,
        50,
        1
    ),
    (
        2,
        'Personality test',
        'Pada test ini akan terdiri dari 90 pasang pernyataan. Pernyataan tersebut berisi tentang sikap dalam situasi kerja.  Tidak ada jawaban yang benar ataupun jawaban yang salah dalam tes ini. Silahkan menjawab setiap pernyataan yang ada secara “SPONTAN” dan “SECEPAT MUNGKIN”. SEMUA PERTANYAAN WAJIB DIJAWAB',
        'Test ini bertujuan untuk menentukan tipe kepribadian anda.',
        '1. Kemampuan berpikir abstrak 2. Penalaran logis nonverbal 3. Pola, bentuk, dan hubungan visual',
        NULL,
        40,
        90,
        2
    );

-- -----------------------------------------------------

-- =====================================================
-- SECTIONS
-- =====================================================

INSERT INTO
    sections (
        id,
        time,
        stage,
        surveyId,
        created_at
    )
VALUES (
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        180,
        'quiz',
        1,
        '2026-11-23 05:45:15.122473'
    ),
    (
        '11e97e5d-70a1-4dab-92b4-3a976e0496c5',
        NULL,
        'instruction',
        1,
        '2026-11-23 05:45:15.320654'
    ),
    (
        '3ecd4075-1856-438a-bb6f-43cd5038c60b',
        200,
        'quiz',
        2,
        '2026-11-23 05:45:18.964904'
    ),
    (
        'be4c29f6-8e7a-48ba-b54d-4f9432dad181',
        NULL,
        'instruction',
        1,
        '2026-11-23 05:45:15.077851'
    ),
    (
        '002fbbc2-4782-422f-81eb-50ed48d2ca0f',
        200,
        'quiz',
        2,
        '2026-11-23 05:45:18.859155'
    ),
    (
        '7782d884-7795-4091-aafa-5348477c3692',
        200,
        'quiz',
        2,
        '2026-11-23 05:45:18.916554'
    ),
    (
        '2c7257e4-c0b0-4455-86a4-556730336e09',
        200,
        'quiz',
        2,
        '2026-11-23 05:45:19.073290'
    ),
    (
        '8dc4ea18-0dd6-47da-b764-5ba7bafe5ccb',
        200,
        'quiz',
        2,
        '2026-11-23 05:45:18.747727'
    ),
    (
        '6f3d144e-db5c-4ca1-b4ae-671b2cbcc188',
        200,
        'quiz',
        2,
        '2026-11-23 05:45:19.134975'
    ),
    (
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        240,
        'quiz',
        1,
        '2026-11-23 05:45:14.891946'
    ),
    (
        '1c6bc10e-4115-458b-9241-783001340692',
        200,
        'quiz',
        2,
        '2026-11-23 05:45:19.014355'
    ),
    (
        '77ec1ca1-cbe7-48b2-8fd1-904dd92f3f10',
        NULL,
        'instruction',
        1,
        '2026-11-23 05:45:14.865733'
    ),
    (
        '07b40ef4-2c9b-4bcd-a654-93fcf7d589c7',
        150,
        'quiz',
        1,
        '2026-11-23 05:45:15.358305'
    ),
    (
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        180,
        'quiz',
        1,
        '2026-11-23 05:45:14.684201'
    ),
    (
        '661836cf-3407-4bb7-8b1e-b73569bcee21',
        200,
        'quiz',
        2,
        '2026-11-23 05:45:18.807222'
    ),
    (
        'ed20edeb-f28c-4dec-b9d0-b7c49f94c58d',
        300,
        'instruction',
        2,
        '2026-11-23 05:45:18.740850'
    ),
    (
        '7ec8b3dc-5ada-4df0-8424-ba670a56f6ca',
        300,
        'instruction',
        1,
        '2026-11-23 05:45:14.647139'
    ),
    (
        'fb6546c4-8835-43c0-9d8d-ca70fbbd777e',
        200,
        'quiz',
        2,
        '2026-11-23 05:45:19.196359'
    );
-- -----------------------------------------------------

-- =====================================================
-- QUESTIONS
-- =====================================================

INSERT INTO
    questions (
        id,
        noSoal,
        noSoalOverall,
        questionText,
        questionType,
        sectionId,
        imagePath,
        questionInstructions,
        created_at
    )
VALUES (
        'c6349d62-e7ed-4882-9658-01e6c8385dca',
        3,
        21,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/6-page/soal-3.png',
        NULL,
        '2026-11-23 05:45:14.918255'
    ),
    (
        '7a9e73ce-7e83-4fe5-a97e-028c28ce7823',
        4,
        7,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/3-page/soal-1.png',
        NULL,
        '2026-11-23 05:45:14.732507'
    ),
    (
        '8f9d5bb8-8bf5-4735-9c06-02918df78f70',
        4,
        39,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/9-page/soal-4.png',
        NULL,
        '2026-11-23 05:45:15.172618'
    ),
    (
        '9c418452-c904-4278-b3e9-05c6c7de5084',
        3,
        38,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/9-page/soal-3.png',
        NULL,
        '2026-11-23 05:45:15.158527'
    ),
    (
        '3a638fbb-46b7-4f4d-b911-06a7f18dd894',
        1,
        32,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '7782d884-7795-4091-aafa-5348477c3692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.917921'
    ),
    (
        '32d120b6-1280-44bf-9f56-06fff27a5786',
        4,
        55,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '1c6bc10e-4115-458b-9241-783001340692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.032952'
    ),
    (
        '6ceb7caa-d7d2-4e93-9cc9-09b8481a91bc',
        8,
        89,
        'Pilih yang paling menggambarkan anda',
        'choice',
        'fb6546c4-8835-43c0-9d8d-ca70fbbd777e',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.240453'
    ),
    (
        'beb7f346-b6fc-4f9a-a6fd-0a91c12a3031',
        8,
        19,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '661836cf-3407-4bb7-8b1e-b73569bcee21',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.844694'
    ),
    (
        '828f255f-f1f3-46ed-869c-0b3e2f6bad4a',
        6,
        67,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '2c7257e4-c0b0-4455-86a4-556730336e09',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.105539'
    ),
    (
        '4a0ae4a8-b6d1-4e2e-a062-0cd3e1cae534',
        11,
        29,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/7-page/soal-5.png',
        NULL,
        '2026-11-23 05:45:15.025771'
    ),
    (
        '2a4890fa-d45f-4fd2-82cd-0dbeca1f5646',
        3,
        54,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '1c6bc10e-4115-458b-9241-783001340692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.028263'
    ),
    (
        'a95e98da-0068-4c91-a165-0ea0c29aa5e6',
        5,
        8,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/3-page/soal-2.png',
        NULL,
        '2026-11-23 05:45:14.746398'
    ),
    (
        'd1675b7f-ac7c-43ee-b5fb-0f3d10d0b0df',
        4,
        25,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '002fbbc2-4782-422f-81eb-50ed48d2ca0f',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.877965'
    ),
    (
        '01f76120-7f9b-4c4b-9f8b-0f99725d0b2a',
        10,
        28,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/7-page/soal-4.png',
        NULL,
        '2026-11-23 05:45:15.012388'
    ),
    (
        '4fd64459-afd1-48f6-a3cc-103303d30fb2',
        4,
        65,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '2c7257e4-c0b0-4455-86a4-556730336e09',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.093379'
    ),
    (
        'a8249e55-28c9-484f-a8cc-11668236e96f',
        6,
        41,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/10-page/soal-1.png',
        NULL,
        '2026-11-23 05:45:15.202392'
    ),
    (
        '763b33ae-a907-4e2d-bac7-11ab9a60c5bf',
        9,
        50,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '3ecd4075-1856-438a-bb6f-43cd5038c60b',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.005066'
    ),
    (
        '5ebb737a-ad6e-4af1-a9a5-139d253b9ad1',
        12,
        47,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/10-page/soal-7.png',
        NULL,
        '2026-11-23 05:45:15.292409'
    ),
    (
        '513dfef3-2f93-4cf7-8da3-142568755457',
        10,
        41,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '7782d884-7795-4091-aafa-5348477c3692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.960624'
    ),
    (
        'df792696-caf4-4b21-bce9-144287d8afd9',
        9,
        44,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/10-page/soal-4.png',
        NULL,
        '2026-11-23 05:45:15.249535'
    ),
    (
        '2feaff74-63d2-460d-94df-1617a9ab9adb',
        3,
        3,
        'Pilih 1 opsi',
        'choice',
        '7ec8b3dc-5ada-4df0-8424-ba670a56f6ca',
        'http://localhost:3005/uploads/soal-CIFT/1-page/2-soal.png',
        'Perhatikan kotak 1, 2, dan 3. Setiap kotak menunjukkan perubahan pola gambar. Kotak ke-4 masih kosong. Tugas Anda adalah menentukan gambar yang tepat untuk kotak ke-4 berdasarkan pola perubahan tersebut. Untuk soal nomor ini, gambar yang benar adalah pilihan E. Silhakn Anda klik pada huruf E.',
        '2026-11-23 05:45:14.674295'
    ),
    (
        'c0f06765-77bb-4d51-98b4-164816116839',
        10,
        51,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '3ecd4075-1856-438a-bb6f-43cd5038c60b',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.009298'
    ),
    (
        'c2dd1cdf-b569-4ff1-b3d4-1ccfbc3e880c',
        4,
        45,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '3ecd4075-1856-438a-bb6f-43cd5038c60b',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.980701'
    ),
    (
        '82f8053a-4b87-402f-94e2-20caa4ff818e',
        5,
        26,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '002fbbc2-4782-422f-81eb-50ed48d2ca0f',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.885562'
    ),
    (
        'ada1e233-4706-485e-abd7-223683a42785',
        10,
        11,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '8dc4ea18-0dd6-47da-b764-5ba7bafe5ccb',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.801662'
    ),
    (
        '2c467bf5-4644-4642-b84b-245803e72c27',
        11,
        46,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/10-page/soal-6.png',
        NULL,
        '2026-11-23 05:45:15.278216'
    ),
    (
        '1bd3d8b5-ea8b-43bc-b12b-253dcfe60328',
        6,
        7,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '8dc4ea18-0dd6-47da-b764-5ba7bafe5ccb',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.777319'
    ),
    (
        '7eb25461-bdce-4db0-ba44-262663a6f1c0',
        8,
        29,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '002fbbc2-4782-422f-81eb-50ed48d2ca0f',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.900445'
    ),
    (
        '2b8139eb-eb6c-471e-bb25-278627b36967',
        2,
        20,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/6-page/soal-2.png',
        NULL,
        '2026-11-23 05:45:14.906273'
    ),
    (
        'c897eec9-d711-414d-8c9b-2837af61c945',
        4,
        5,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '8dc4ea18-0dd6-47da-b764-5ba7bafe5ccb',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.765654'
    ),
    (
        '25fc99c1-aae1-41ca-b1be-284bb0d42acd',
        10,
        71,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '2c7257e4-c0b0-4455-86a4-556730336e09',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.129287'
    ),
    (
        '142e0317-f69e-499a-bcef-2be5736e6610',
        4,
        15,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '661836cf-3407-4bb7-8b1e-b73569bcee21',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.825283'
    ),
    (
        '06a1555e-71a7-4b4b-adf1-2d105db83fe1',
        8,
        39,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '7782d884-7795-4091-aafa-5348477c3692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.950134'
    ),
    (
        '46a4d4ca-85d2-4501-9632-2dcd32e28cf7',
        5,
        56,
        'Pilih 1 opsi',
        'choice',
        '07b40ef4-2c9b-4bcd-a654-93fcf7d589c7',
        'http://localhost:3005/uploads/soal-CIFT/12-page/soal-5.png',
        NULL,
        '2026-11-23 05:45:15.410498'
    ),
    (
        '9ac1bcfa-5d58-41ac-a967-2e256dafe895',
        7,
        10,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/3-page/soal-4.png',
        NULL,
        '2026-11-23 05:45:14.772298'
    ),
    (
        '226b18c6-19ad-4ca5-95c0-303772b70d66',
        10,
        45,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/10-page/soal-5.png',
        NULL,
        '2026-11-23 05:45:15.264408'
    ),
    (
        '6741a325-e571-47bf-959d-32ca4423ca78',
        7,
        78,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '6f3d144e-db5c-4ca1-b4ae-671b2cbcc188',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.171658'
    ),
    (
        '04a6f079-a7d6-474d-b9bc-33089f7893b1',
        2,
        73,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '6f3d144e-db5c-4ca1-b4ae-671b2cbcc188',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.142327'
    ),
    (
        '9028df07-6147-4b36-b7fc-356d4521e122',
        5,
        86,
        'Pilih yang paling menggambarkan anda',
        'choice',
        'fb6546c4-8835-43c0-9d8d-ca70fbbd777e',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.222008'
    ),
    (
        '358d5603-dbba-4ec4-9cff-3951b7fb65f6',
        9,
        80,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '6f3d144e-db5c-4ca1-b4ae-671b2cbcc188',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.184052'
    ),
    (
        'ccd6cfe2-00f3-4902-98dd-3d81b966ec51',
        1,
        52,
        'Pilih 1 opsi',
        'choice',
        '07b40ef4-2c9b-4bcd-a654-93fcf7d589c7',
        'http://localhost:3005/uploads/soal-CIFT/12-page/soal-1.png',
        NULL,
        '2026-11-23 05:45:15.360294'
    ),
    (
        'cc08a3d2-1411-4f63-919e-3e13b413cc96',
        11,
        14,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/4-page/soal2.png',
        NULL,
        '2026-11-23 05:45:14.822699'
    ),
    (
        '3fb5d2aa-3793-450a-b2bc-3e3889e14960',
        10,
        91,
        'Pilih yang paling menggambarkan anda',
        'choice',
        'fb6546c4-8835-43c0-9d8d-ca70fbbd777e',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.251843'
    ),
    (
        '15d9c1a6-f0f5-4f69-b5c0-414dc794fac7',
        8,
        26,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/7-page/soal-2.png',
        NULL,
        '2026-11-23 05:45:14.986084'
    ),
    (
        '3878f900-1172-4965-adcf-4323063aa0c8',
        1,
        82,
        'Pilih yang paling menggambarkan anda',
        'choice',
        'fb6546c4-8835-43c0-9d8d-ca70fbbd777e',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.198464'
    ),
    (
        'fcb075b6-08ad-4639-9cc5-44f6eedeff11',
        2,
        18,
        'Pilih 2 opsi',
        'multi-choice',
        '77ec1ca1-cbe7-48b2-8fd1-904dd92f3f10',
        'http://localhost:3005/uploads/soal-CIFT/5-page/soal-2.png',
        'Pada bagian ini, saudara akan melihat 4 kotak dengan gambar-gambar, tanda atau bangun ruang didalamnya. Tugas Saudara untuk mencari dua kotak dengan gambar yang berbeda jika dibandingkan dengan ketiga kotak lainnya. Jadi pada bagian ini  Sdr diminta untuk memilih 2 jawaban pada setiap soalnya. Untuk soal ini jawaban yang benar adalah C dan E',
        '2026-11-23 05:45:14.879622'
    ),
    (
        'c112e0a6-c485-45fd-8b11-4525980c29f9',
        5,
        46,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '3ecd4075-1856-438a-bb6f-43cd5038c60b',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.985603'
    ),
    (
        'b65689af-c1d6-460c-b840-45a3b25444b1',
        7,
        28,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '002fbbc2-4782-422f-81eb-50ed48d2ca0f',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.895795'
    ),
    (
        '94d9934d-97f4-4407-a784-47fb663f24b8',
        1,
        2,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '8dc4ea18-0dd6-47da-b764-5ba7bafe5ccb',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.749189'
    ),
    (
        'd4f3e21d-1308-4876-b793-483c0c6130ad',
        3,
        54,
        'Pilih 1 opsi',
        'choice',
        '07b40ef4-2c9b-4bcd-a654-93fcf7d589c7',
        'http://localhost:3005/uploads/soal-CIFT/12-page/soal-3.png',
        NULL,
        '2026-11-23 05:45:15.384385'
    ),
    (
        '88bab42b-dba3-4324-bb7f-489829d510ce',
        9,
        20,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '661836cf-3407-4bb7-8b1e-b73569bcee21',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.849020'
    ),
    (
        '4ac825eb-929b-4b4b-9b3b-48aeddc6ed61',
        12,
        30,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/7-page/soal-6.png',
        NULL,
        '2026-11-23 05:45:15.037415'
    ),
    (
        '563b2a0c-dcde-4d91-bd60-4a4fab69e7c5',
        1,
        1,
        'Pilih yang paling menggambarkan anda. Ini hanya contoh soal dan tidak berpengaruh pada penilaian akhir',
        'choice',
        'ed20edeb-f28c-4dec-b9d0-b7c49f94c58d',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.742726'
    ),
    (
        '5717b6ca-5c21-4b6f-bb6b-4a716caf49af',
        7,
        38,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '7782d884-7795-4091-aafa-5348477c3692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.945593'
    ),
    (
        '7c6b7917-64ea-4f40-b157-4df2e1f9fb42',
        8,
        59,
        'Pilih 1 opsi',
        'choice',
        '07b40ef4-2c9b-4bcd-a654-93fcf7d589c7',
        'http://localhost:3005/uploads/soal-CIFT/Last-page/soal-3.png',
        NULL,
        '2026-11-23 05:45:15.445726'
    ),
    (
        '9ce10e14-4537-450d-a82c-4e7339d47a6d',
        3,
        6,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/2/soal-3.png',
        NULL,
        '2026-11-23 05:45:14.718465'
    ),
    (
        'b1a81b60-5e3f-476f-8895-4f737436f701',
        3,
        51,
        'Pilih 1 opsi',
        'choice',
        '11e97e5d-70a1-4dab-92b4-3a976e0496c5',
        'http://localhost:3005/uploads/soal-CIFT/11-page/soal-3.png',
        'Pada soal ketiga, posisi titik berada di atas garis lengkung dan berada dalam persegi panjang. Maka jawaban yang benar adalah B, karena titik masih dapat ditempatkan diatas garis lengkung dan didalam segiempat.',
        '2026-11-23 05:45:15.346260'
    ),
    (
        '016b14c4-5c6f-4185-a5bb-50819805ce28',
        12,
        15,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/4-page/soal3.png',
        NULL,
        '2026-11-23 05:45:14.837571'
    ),
    (
        'db2baa5b-1080-4858-915c-5119ddcccb87',
        2,
        63,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '2c7257e4-c0b0-4455-86a4-556730336e09',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.081101'
    ),
    (
        '3582e4c9-9a1d-493d-8171-544eaae9ba34',
        2,
        43,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '3ecd4075-1856-438a-bb6f-43cd5038c60b',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.970636'
    ),
    (
        '5b15f547-4b75-4720-b6ad-56e221d92899',
        3,
        84,
        'Pilih yang paling menggambarkan anda',
        'choice',
        'fb6546c4-8835-43c0-9d8d-ca70fbbd777e',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.210422'
    ),
    (
        '4f20af21-8289-4092-ac98-5ac0fd611e9c',
        13,
        48,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/10-page/soal-8.png',
        NULL,
        '2026-11-23 05:45:15.306073'
    ),
    (
        'bcc3db9b-40c9-4991-b7c0-5c2a7bf22a03',
        8,
        11,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/3-page/soal-5.png',
        NULL,
        '2026-11-23 05:45:14.783488'
    ),
    (
        '3765a31c-61bf-4643-a197-5d1d4f9f2289',
        4,
        75,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '6f3d144e-db5c-4ca1-b4ae-671b2cbcc188',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.153518'
    ),
    (
        '0ffd1a67-22a3-422a-b496-612e92df425f',
        7,
        68,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '2c7257e4-c0b0-4455-86a4-556730336e09',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.111374'
    ),
    (
        '4951167e-0afe-4b54-8cd5-625549ac3a84',
        3,
        44,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '3ecd4075-1856-438a-bb6f-43cd5038c60b',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.975414'
    ),
    (
        'c11177b6-6594-4b5f-bb64-633411bb8fcf',
        4,
        35,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '7782d884-7795-4091-aafa-5348477c3692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.931830'
    ),
    (
        'bfcc2c14-1271-49c5-9ae4-65c15d52b935',
        6,
        27,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '002fbbc2-4782-422f-81eb-50ed48d2ca0f',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.890967'
    ),
    (
        'ed45eccc-6566-40ff-8e96-66ee5de268f8',
        1,
        36,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/9-page/soal-1.png',
        NULL,
        '2026-11-23 05:45:15.124670'
    ),
    (
        '36da9bde-ab39-4761-8d58-67e50c8c582a',
        4,
        22,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/6-page/soal-4.png',
        NULL,
        '2026-11-23 05:45:14.930392'
    ),
    (
        '12c56494-b1d6-4775-a797-6afe05f7581d',
        4,
        55,
        'Pilih 1 opsi',
        'choice',
        '07b40ef4-2c9b-4bcd-a654-93fcf7d589c7',
        'http://localhost:3005/uploads/soal-CIFT/12-page/soal-4.png',
        NULL,
        '2026-11-23 05:45:15.396157'
    ),
    (
        '8d6c2e5e-3fc6-4ffd-b00b-6bf25c0f0342',
        1,
        33,
        'Pilih 1 opsi',
        'choice',
        'be4c29f6-8e7a-48ba-b54d-4f9432dad181',
        'http://localhost:3005/uploads/soal-CIFT/8-page/soal-1.png',
        'Pada bagian ini, Anda akan melihat satu kotak besar dengan kotak-kotak lebih kecil didalamnya. Anggap kotak besar tersebut sebagai kain yang berpola atau bermotif. Tugas Anda untuk memilih satu kotak dari keenam kotak disebelah kanan yang memiliki pola yang sama dengan kotak besar. Untuk soal ini jawaban yang benar adalah pilihan B.',
        '2026-11-23 05:45:15.080082'
    ),
    (
        'd8223d40-2349-43c1-b42c-6c9af85c3f12',
        1,
        22,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '002fbbc2-4782-422f-81eb-50ed48d2ca0f',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.860744'
    ),
    (
        'bfacacf5-2bf6-43c9-a5c0-714583acfa11',
        3,
        34,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '7782d884-7795-4091-aafa-5348477c3692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.927312'
    ),
    (
        'c00fec93-3a4c-46fa-b3e3-7456dd8218cb',
        1,
        62,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '2c7257e4-c0b0-4455-86a4-556730336e09',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.075166'
    ),
    (
        '0df90a3b-4d19-477f-9849-749d6d962ea4',
        7,
        18,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '661836cf-3407-4bb7-8b1e-b73569bcee21',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.840207'
    ),
    (
        '63ade0c1-0b70-4bf3-a109-75c93b4a1692',
        6,
        77,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '6f3d144e-db5c-4ca1-b4ae-671b2cbcc188',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.166544'
    ),
    (
        'c9be43d1-7b74-42e7-9495-761283fd4d86',
        5,
        23,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/6-page/soal-5.png',
        NULL,
        '2026-11-23 05:45:14.942517'
    ),
    (
        'd623673a-d32f-49b8-8b00-78bb8c8f1aad',
        1,
        4,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/2/soal-1.png',
        NULL,
        '2026-11-23 05:45:14.686965'
    ),
    (
        '29d99ccd-e388-4890-9b72-7ad49b7087b0',
        2,
        23,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '002fbbc2-4782-422f-81eb-50ed48d2ca0f',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.866012'
    ),
    (
        '689e1f45-8ebb-40e1-bf86-7e6e5e19308e',
        2,
        37,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/9-page/soal-2.png',
        NULL,
        '2026-11-23 05:45:15.142758'
    ),
    (
        '59f60d59-88f7-4038-af52-7e946824ea78',
        2,
        33,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '7782d884-7795-4091-aafa-5348477c3692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.922455'
    ),
    (
        'ad2d446a-3206-4aa8-b8e5-802a828cf3fa',
        7,
        8,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '8dc4ea18-0dd6-47da-b764-5ba7bafe5ccb',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.783715'
    ),
    (
        '727c0c8b-277a-4fb2-81b3-810a6f070552',
        6,
        17,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '661836cf-3407-4bb7-8b1e-b73569bcee21',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.835146'
    ),
    (
        'fb673f68-c23e-467c-b05b-83be4d56a18b',
        9,
        60,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '1c6bc10e-4115-458b-9241-783001340692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.062397'
    ),
    (
        '933c298a-e11a-47ff-bc4a-853658a12fc5',
        2,
        3,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '8dc4ea18-0dd6-47da-b764-5ba7bafe5ccb',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.753974'
    ),
    (
        '8dd35c61-f1ca-4a02-ad25-87b625db8dd9',
        7,
        42,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/10-page/soal-2.png',
        NULL,
        '2026-11-23 05:45:15.215475'
    ),
    (
        '8bf8baa0-90f8-4821-88d1-87f0147708c6',
        6,
        37,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '7782d884-7795-4091-aafa-5348477c3692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.941369'
    ),
    (
        'b12f2277-9bc5-45e3-89b3-881542bdeacc',
        9,
        40,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '7782d884-7795-4091-aafa-5348477c3692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.956029'
    ),
    (
        '484c46fe-f25c-4a18-828b-89ca2c324b54',
        8,
        59,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '1c6bc10e-4115-458b-9241-783001340692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.056266'
    ),
    (
        '86db3c25-c401-4bdc-9ed6-8b6977211ec4',
        6,
        24,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/6-page/soal-6.png',
        NULL,
        '2026-11-23 05:45:14.961748'
    ),
    (
        '0e4e3bd6-731b-412f-a80c-8ee85418494e',
        2,
        53,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '1c6bc10e-4115-458b-9241-783001340692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.023063'
    ),
    (
        '9b87b353-6258-407b-8ec5-90084232c0d2',
        9,
        70,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '2c7257e4-c0b0-4455-86a4-556730336e09',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.123224'
    ),
    (
        '1aa2e55c-4c18-4bcf-876d-90a903781428',
        3,
        35,
        'Pilih 1 opsi',
        'choice',
        'be4c29f6-8e7a-48ba-b54d-4f9432dad181',
        'http://localhost:3005/uploads/soal-CIFT/8-page/soal-3.png',
        'Pada bagian ini, Anda akan melihat satu kotak besar dengan kotak-kotak lebih kecil didalamnya. Anggap kotak besar tersebut sebagai kain yang berpola atau bermotif. Tugas Anda untuk memilih satu kotak dari keenam kotak disebelah kanan yang memiliki pola yang sama dengan kotak besar. Untuk soal ini jawaban yang benar adalah pilihan F.',
        '2026-11-23 05:45:15.108024'
    ),
    (
        '15b24b5e-8e4a-419e-aac4-936c6e928100',
        2,
        50,
        'Pilih 1 opsi',
        'choice',
        '11e97e5d-70a1-4dab-92b4-3a976e0496c5',
        'http://localhost:3005/uploads/soal-CIFT/11-page/soal-2.png',
        'Pada soal kedua, posisi titik berada dalam area dua buah segitiga yang berpotongan. Maka jawaban yang benar adalah D, karena posisi titik masih bisa ditempatkan dalam 2 buah segitiga.',
        '2026-11-23 05:45:15.334581'
    ),
    (
        'cffa48c0-8d58-44ed-9be7-968b2c6afe5c',
        7,
        88,
        'Pilih yang paling menggambarkan anda',
        'choice',
        'fb6546c4-8835-43c0-9d8d-ca70fbbd777e',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.234519'
    ),
    (
        '592d5a27-948d-4743-919f-983644e13197',
        10,
        61,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '1c6bc10e-4115-458b-9241-783001340692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.067867'
    ),
    (
        'd72b28b1-51f7-4f2c-8289-9ac3620afb29',
        8,
        43,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/10-page/soal-3.png',
        NULL,
        '2026-11-23 05:45:15.233653'
    ),
    (
        '8f6bd92b-a3b1-4081-8c50-9c04a1fc9fcd',
        1,
        12,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '661836cf-3407-4bb7-8b1e-b73569bcee21',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.809038'
    ),
    (
        'b9463316-22a8-4620-ae7f-9e27c68d8001',
        3,
        74,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '6f3d144e-db5c-4ca1-b4ae-671b2cbcc188',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.147995'
    ),
    (
        '8a5567fd-2de2-41be-a0cb-9ebdf3de982e',
        7,
        25,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/7-page/soal-1.png',
        NULL,
        '2026-11-23 05:45:14.974150'
    ),
    (
        '75881d62-080d-433a-b6c5-9f3e02915481',
        1,
        42,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '3ecd4075-1856-438a-bb6f-43cd5038c60b',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.966299'
    ),
    (
        'a7535aba-d0f2-4c54-b188-a633d4623745',
        5,
        6,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '8dc4ea18-0dd6-47da-b764-5ba7bafe5ccb',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.771230'
    ),
    (
        '235f448d-1205-4431-8f5b-a71b19cf9a36',
        9,
        10,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '8dc4ea18-0dd6-47da-b764-5ba7bafe5ccb',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.796187'
    ),
    (
        '70a20647-3260-4322-b577-a8c58842cb56',
        4,
        85,
        'Pilih yang paling menggambarkan anda',
        'choice',
        'fb6546c4-8835-43c0-9d8d-ca70fbbd777e',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.216157'
    ),
    (
        'bcbe46c6-a2cc-40e7-aedf-aa9800a9d38d',
        6,
        87,
        'Pilih yang paling menggambarkan anda',
        'choice',
        'fb6546c4-8835-43c0-9d8d-ca70fbbd777e',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.228101'
    ),
    (
        '6ce3fda1-13ab-4765-a6b7-ad5605d58a9f',
        9,
        27,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/7-page/soal-3.png',
        NULL,
        '2026-11-23 05:45:14.998643'
    ),
    (
        '42b971eb-079a-4515-af52-b0e86d6088d8',
        5,
        56,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '1c6bc10e-4115-458b-9241-783001340692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.038658'
    ),
    (
        '16d926ff-34f1-49e0-9603-b0f0e3df3a82',
        8,
        79,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '6f3d144e-db5c-4ca1-b4ae-671b2cbcc188',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.177129'
    ),
    (
        'cb9e7d02-4f00-485e-988c-b202581ed6fd',
        10,
        13,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/4-page/soal1.png',
        NULL,
        '2026-11-23 05:45:14.809885'
    ),
    (
        '5f876643-c575-432a-a7d8-b323820d217d',
        1,
        17,
        'Pilih 2 opsi',
        'multi-choice',
        '77ec1ca1-cbe7-48b2-8fd1-904dd92f3f10',
        'http://localhost:3005/uploads/soal-CIFT/5-page/soal-1.png',
        'Pada bagian ini, saudara akan melihat 4 kotak dengan gambar-gambar, tanda atau bangun ruang didalamnya. Tugas Saudara untuk mencari dua kotak dengan gambar yang berbeda jika dibandingkan dengan ketiga kotak lainnya. Jadi pada bagian ini  Sdr diminta untuk memilih 2 jawaban pada setiap soalnya. Untuk soal ini jawaban yang benar adalah B dan D',
        '2026-11-23 05:45:14.867803'
    ),
    (
        '71b7207f-9228-498c-8ccf-b4311643138f',
        1,
        72,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '6f3d144e-db5c-4ca1-b4ae-671b2cbcc188',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.136988'
    ),
    (
        '83187ee1-9323-4b5f-ac91-b606b9e4e36f',
        9,
        90,
        'Pilih yang paling menggambarkan anda',
        'choice',
        'fb6546c4-8835-43c0-9d8d-ca70fbbd777e',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.246456'
    ),
    (
        '403a1944-89c3-405b-ae4e-b811e44961c8',
        1,
        49,
        'Pilih 1 opsi',
        'choice',
        '11e97e5d-70a1-4dab-92b4-3a976e0496c5',
        'http://localhost:3005/uploads/soal-CIFT/11-page/soal-1.png',
        'Pada soal pertama, posisi titik berada dalam perpotongan bentuk persegi dan lingkaran. Maka jawaban yang benar adalah C karena posisi titik masih berada dalam perpotongan persegi dan lingkaran.',
        '2026-11-23 05:45:15.322601'
    ),
    (
        'e800826a-f97f-4cc6-b639-b82a896b682f',
        2,
        53,
        'Pilih 1 opsi',
        'choice',
        '07b40ef4-2c9b-4bcd-a654-93fcf7d589c7',
        'http://localhost:3005/uploads/soal-CIFT/12-page/soal-2.png',
        NULL,
        '2026-11-23 05:45:15.371754'
    ),
    (
        '74ed51b2-a899-4d79-80dd-b931ee1f24f5',
        6,
        47,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '3ecd4075-1856-438a-bb6f-43cd5038c60b',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.990453'
    ),
    (
        '522bebe4-499c-4b76-8160-b9ace1564314',
        10,
        61,
        'Pilih 1 opsi',
        'choice',
        '07b40ef4-2c9b-4bcd-a654-93fcf7d589c7',
        'http://localhost:3005/uploads/soal-CIFT/Last-page/soal-5.png',
        NULL,
        '2026-11-23 05:45:15.468367'
    ),
    (
        'c333d6d6-e6cb-4195-a194-bcc73311c80e',
        7,
        58,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '1c6bc10e-4115-458b-9241-783001340692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.049986'
    ),
    (
        '1b1b925f-f1fe-4a9c-8781-bcf1e2fae6b0',
        5,
        36,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '7782d884-7795-4091-aafa-5348477c3692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.936875'
    ),
    (
        'f61b5ae4-4a28-4db6-bcb0-be76390648c0',
        10,
        21,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '661836cf-3407-4bb7-8b1e-b73569bcee21',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.853497'
    ),
    (
        '9505e310-5e7a-4b96-a57f-bfc836622d59',
        9,
        12,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/3-page/soal-6.png',
        NULL,
        '2026-11-23 05:45:14.798399'
    ),
    (
        '5fc515d6-ca67-47b5-8830-c0ee7a453f4e',
        10,
        31,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '002fbbc2-4782-422f-81eb-50ed48d2ca0f',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.911620'
    ),
    (
        'e0ca73a9-d357-4781-ad9e-c304e03cd288',
        8,
        49,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '3ecd4075-1856-438a-bb6f-43cd5038c60b',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.000302'
    ),
    (
        '69b6ec45-fda7-4930-a67b-c3734866a70a',
        5,
        76,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '6f3d144e-db5c-4ca1-b4ae-671b2cbcc188',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.159164'
    ),
    (
        '04560cea-8bcc-4cfc-9d70-c482be80fea5',
        2,
        34,
        'Pilih 1 opsi',
        'choice',
        'be4c29f6-8e7a-48ba-b54d-4f9432dad181',
        'http://localhost:3005/uploads/soal-CIFT/8-page/soal-2.png',
        'Pada bagian ini, Anda akan melihat satu kotak besar dengan kotak-kotak lebih kecil didalamnya. Anggap kotak besar tersebut sebagai kain yang berpola atau bermotif. Tugas Anda untuk memilih satu kotak dari keenam kotak disebelah kanan yang memiliki pola yang sama dengan kotak besar. Untuk soal ini jawaban yang benar adalah pilihan C.',
        '2026-11-23 05:45:15.094945'
    ),
    (
        'b9337bba-b66c-41ee-8860-cd37186b4432',
        10,
        81,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '6f3d144e-db5c-4ca1-b4ae-671b2cbcc188',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.190316'
    ),
    (
        '7d18f8f5-9162-4b1f-bbb1-d0f4d8e58507',
        3,
        14,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '661836cf-3407-4bb7-8b1e-b73569bcee21',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.819315'
    ),
    (
        '10a5ae90-4984-46b4-ad13-d3c7cbfd7182',
        1,
        1,
        'Pilih 1 opsi',
        'choice',
        '7ec8b3dc-5ada-4df0-8424-ba670a56f6ca',
        'http://localhost:3005/uploads/soal-CIFT/1-page/o-soal.png',
        'Perhatikan kotak 1, 2, dan 3. Setiap kotak menunjukkan perubahan pola gambar. Kotak ke-4 masih kosong. Tugas Anda adalah menentukan gambar yang tepat untuk kotak ke-4 berdasarkan pola perubahan tersebut. Untuk soal nomor 1, gambar yang benar adalah pilihan C. Silhakn Anda klik pada huruf C',
        '2026-11-23 05:45:14.649989'
    ),
    (
        'af1b4d67-9a7d-4372-9ec4-d503663a017c',
        1,
        52,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '1c6bc10e-4115-458b-9241-783001340692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.017150'
    ),
    (
        'e626eaab-3d23-41ed-8a86-d7ce6fe1e8c9',
        7,
        48,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '3ecd4075-1856-438a-bb6f-43cd5038c60b',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.995426'
    ),
    (
        '57f08dfc-291b-479e-ad4b-d8dbd91688db',
        6,
        9,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/3-page/soal-3.png',
        NULL,
        '2026-11-23 05:45:14.759419'
    ),
    (
        '74097afb-4f98-4acd-b060-ddbcac2bd1ae',
        8,
        9,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '8dc4ea18-0dd6-47da-b764-5ba7bafe5ccb',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.789744'
    ),
    (
        'c5f187bf-4ff4-4109-8e9c-dfe43df6d36f',
        2,
        5,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/2/soal-2.png',
        NULL,
        '2026-11-23 05:45:14.703080'
    ),
    (
        'ff66df32-9660-4ea8-9c8f-e04c5d6dcbaf',
        6,
        57,
        'Pilih 1 opsi',
        'choice',
        '07b40ef4-2c9b-4bcd-a654-93fcf7d589c7',
        'http://localhost:3005/uploads/soal-CIFT/Last-page/soal-1.png',
        NULL,
        '2026-11-23 05:45:15.422568'
    ),
    (
        '647cc2f3-f5f4-449e-8b1d-e16637e4b9f4',
        5,
        40,
        'Pilih 1 opsi',
        'choice',
        'ac21c84c-f757-4e3d-8cfe-2524ec796de8',
        'http://localhost:3005/uploads/soal-CIFT/9-page/soal-5.png',
        NULL,
        '2026-11-23 05:45:15.187187'
    ),
    (
        'af232fa8-4f70-4764-addc-e2b3aa8e89fc',
        2,
        2,
        'Pilih 1 opsi',
        'choice',
        '7ec8b3dc-5ada-4df0-8424-ba670a56f6ca',
        'http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png',
        'Perhatikan kotak 1, 2, dan 3. Setiap kotak menunjukkan perubahan pola gambar. Kotak ke-4 masih kosong. Tugas Anda adalah menentukan gambar yang tepat untuk kotak ke-4 berdasarkan pola perubahan tersebut. Untuk soal nomor ini, gambar yang benar adalah pilihan E. Silhakn Anda klik pada huruf E.',
        '2026-11-23 05:45:14.662845'
    ),
    (
        'b0c9661a-0b2b-4184-a75d-e3e33ece873e',
        1,
        19,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/6-page/soal-1.png',
        NULL,
        '2026-11-23 05:45:14.894227'
    ),
    (
        'c5ae1c5e-3511-4fdd-8916-e3ee8ff68544',
        7,
        58,
        'Pilih 1 opsi',
        'choice',
        '07b40ef4-2c9b-4bcd-a654-93fcf7d589c7',
        'http://localhost:3005/uploads/soal-CIFT/Last-page/soal-2.png',
        NULL,
        '2026-11-23 05:45:15.434543'
    ),
    (
        'ea60749c-b1a9-4ecd-b61c-e5007eb42b5a',
        3,
        24,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '002fbbc2-4782-422f-81eb-50ed48d2ca0f',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.872075'
    ),
    (
        '72b63980-712c-47c0-8bfd-e54507274598',
        3,
        4,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '8dc4ea18-0dd6-47da-b764-5ba7bafe5ccb',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.759526'
    ),
    (
        '3f5a2ab6-5965-4fa3-8529-e7562a27e480',
        2,
        13,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '661836cf-3407-4bb7-8b1e-b73569bcee21',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.814678'
    ),
    (
        '5a3a71fe-879a-4bcf-ab39-e7f6be92f535',
        14,
        32,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/7-page/soal-8.png',
        NULL,
        '2026-11-23 05:45:15.064728'
    ),
    (
        'f0d3c3cd-6183-4fb8-a444-ea4586476a47',
        8,
        69,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '2c7257e4-c0b0-4455-86a4-556730336e09',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.116927'
    ),
    (
        '1d590dc3-4605-48f0-b588-eff7fae87800',
        6,
        57,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '1c6bc10e-4115-458b-9241-783001340692',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.044255'
    ),
    (
        'b8726341-106a-40a8-a841-f232d2de97a5',
        13,
        16,
        'Pilih 1 opsi',
        'choice',
        'b66cf82a-fb63-4299-bfe3-a7a9a0242c10',
        'http://localhost:3005/uploads/soal-CIFT/4-page/soal4.png',
        NULL,
        '2026-11-23 05:45:14.851657'
    ),
    (
        'ead32ec7-3c47-4621-a8c5-f44d9b1f88ff',
        5,
        16,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '661836cf-3407-4bb7-8b1e-b73569bcee21',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.830112'
    ),
    (
        '3d53a3f9-7ed1-4abe-9191-f9b4d967f1d2',
        3,
        64,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '2c7257e4-c0b0-4455-86a4-556730336e09',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.087118'
    ),
    (
        'c74c005e-20f6-4871-8896-fbac1be2ce83',
        9,
        60,
        'Pilih 1 opsi',
        'choice',
        '07b40ef4-2c9b-4bcd-a654-93fcf7d589c7',
        'http://localhost:3005/uploads/soal-CIFT/Last-page/soal-4.png',
        NULL,
        '2026-11-23 05:45:15.457196'
    ),
    (
        'c3644c75-faa1-4ade-8403-fc1b592584ae',
        2,
        83,
        'Pilih yang paling menggambarkan anda',
        'choice',
        'fb6546c4-8835-43c0-9d8d-ca70fbbd777e',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.204434'
    ),
    (
        'cae0c524-28e0-4fe7-adc7-fc1d48d818af',
        13,
        31,
        'Pilih 2 opsi',
        'multi-choice',
        'a8ace8bf-332a-4a67-8c9e-6c9057c867a1',
        'http://localhost:3005/uploads/soal-CIFT/7-page/soal-7.png',
        NULL,
        '2026-11-23 05:45:15.051609'
    ),
    (
        '2bb031e1-f5e6-49fa-8545-fd7556f3d2eb',
        5,
        66,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '2c7257e4-c0b0-4455-86a4-556730336e09',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:19.098440'
    ),
    (
        '7d46b07d-a0b2-4165-9f88-fe94355ef602',
        9,
        30,
        'Pilih yang paling menggambarkan anda',
        'choice',
        '002fbbc2-4782-422f-81eb-50ed48d2ca0f',
        'localhost:3005/uploads/soal-CIFT/1-page/soal-blank.png',
        NULL,
        '2026-11-23 05:45:18.907173'
    );

-- -----------------------------------------------------

-- =====================================================
-- QUESTION CHOICES
-- =====================================================

INSERT INTO
    questionchoices (
        id,
        choiceText,
        questionId,
        status,
        imagePath,
        created_at
    )
VALUES (
        1,
        '',
        '10a5ae90-4984-46b4-ad13-d3c7cbfd7182',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/o1.png',
        '2026-11-23 05:45:14.652370'
    ),
    (
        2,
        '',
        '10a5ae90-4984-46b4-ad13-d3c7cbfd7182',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/o2.png',
        '2026-11-23 05:45:14.654494'
    ),
    (
        3,
        '',
        '10a5ae90-4984-46b4-ad13-d3c7cbfd7182',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/o3.png',
        '2026-11-23 05:45:14.656386'
    ),
    (
        4,
        '',
        '10a5ae90-4984-46b4-ad13-d3c7cbfd7182',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/o4.png',
        '2026-11-23 05:45:14.659374'
    ),
    (
        5,
        '',
        '10a5ae90-4984-46b4-ad13-d3c7cbfd7182',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/o5.png',
        '2026-11-23 05:45:14.661160'
    ),
    (
        6,
        '',
        'af232fa8-4f70-4764-addc-e2b3aa8e89fc',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/a1.png',
        '2026-11-23 05:45:14.665000'
    ),
    (
        7,
        '',
        'af232fa8-4f70-4764-addc-e2b3aa8e89fc',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/b1.png',
        '2026-11-23 05:45:14.666899'
    ),
    (
        8,
        '',
        'af232fa8-4f70-4764-addc-e2b3aa8e89fc',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/c1.png',
        '2026-11-23 05:45:14.668790'
    ),
    (
        9,
        '',
        'af232fa8-4f70-4764-addc-e2b3aa8e89fc',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/d1.png',
        '2026-11-23 05:45:14.670503'
    ),
    (
        10,
        '',
        'af232fa8-4f70-4764-addc-e2b3aa8e89fc',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/e1.png',
        '2026-11-23 05:45:14.672299'
    ),
    (
        11,
        '',
        '2feaff74-63d2-460d-94df-1617a9ab9adb',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/a2.png',
        '2026-11-23 05:45:14.675935'
    ),
    (
        12,
        '',
        '2feaff74-63d2-460d-94df-1617a9ab9adb',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/b2.png',
        '2026-11-23 05:45:14.677741'
    ),
    (
        13,
        '',
        '2feaff74-63d2-460d-94df-1617a9ab9adb',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/c2.png',
        '2026-11-23 05:45:14.679417'
    ),
    (
        14,
        '',
        '2feaff74-63d2-460d-94df-1617a9ab9adb',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/d2.png',
        '2026-11-23 05:45:14.681001'
    ),
    (
        15,
        '',
        '2feaff74-63d2-460d-94df-1617a9ab9adb',
        0,
        'http://localhost:3005/uploads/soal-CIFT/1-page/e2.png',
        '2026-11-23 05:45:14.682490'
    ),
    (
        16,
        '',
        'd623673a-d32f-49b8-8b00-78bb8c8f1aad',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/a1.png',
        '2026-11-23 05:45:14.690076'
    ),
    (
        17,
        '',
        'd623673a-d32f-49b8-8b00-78bb8c8f1aad',
        1,
        'http://localhost:3005/uploads/soal-CIFT/2/b1.png',
        '2026-11-23 05:45:14.692042'
    ),
    (
        18,
        '',
        'd623673a-d32f-49b8-8b00-78bb8c8f1aad',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/c1.png',
        '2026-11-23 05:45:14.694127'
    ),
    (
        19,
        '',
        'd623673a-d32f-49b8-8b00-78bb8c8f1aad',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/d1.png',
        '2026-11-23 05:45:14.696141'
    ),
    (
        20,
        '',
        'd623673a-d32f-49b8-8b00-78bb8c8f1aad',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/e1.png',
        '2026-11-23 05:45:14.697726'
    ),
    (
        21,
        '',
        'd623673a-d32f-49b8-8b00-78bb8c8f1aad',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/a1.png',
        '2026-11-23 05:45:14.699210'
    ),
    (
        22,
        '',
        'c5f187bf-4ff4-4109-8e9c-dfe43df6d36f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/a2.png',
        '2026-11-23 05:45:14.705445'
    ),
    (
        23,
        '',
        'c5f187bf-4ff4-4109-8e9c-dfe43df6d36f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/b2.png',
        '2026-11-23 05:45:14.708743'
    ),
    (
        24,
        '',
        'c5f187bf-4ff4-4109-8e9c-dfe43df6d36f',
        1,
        'http://localhost:3005/uploads/soal-CIFT/2/c2.png',
        '2026-11-23 05:45:14.710642'
    ),
    (
        25,
        '',
        'c5f187bf-4ff4-4109-8e9c-dfe43df6d36f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/d2.png',
        '2026-11-23 05:45:14.712437'
    ),
    (
        26,
        '',
        'c5f187bf-4ff4-4109-8e9c-dfe43df6d36f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/e2.png',
        '2026-11-23 05:45:14.714630'
    ),
    (
        27,
        '',
        'c5f187bf-4ff4-4109-8e9c-dfe43df6d36f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/f2.png',
        '2026-11-23 05:45:14.716417'
    ),
    (
        28,
        '',
        '9ce10e14-4537-450d-a82c-4e7339d47a6d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/a3.png',
        '2026-11-23 05:45:14.720378'
    ),
    (
        29,
        '',
        '9ce10e14-4537-450d-a82c-4e7339d47a6d',
        1,
        'http://localhost:3005/uploads/soal-CIFT/2/b3.png',
        '2026-11-23 05:45:14.722637'
    ),
    (
        30,
        '',
        '9ce10e14-4537-450d-a82c-4e7339d47a6d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/c3.png',
        '2026-11-23 05:45:14.724443'
    ),
    (
        31,
        '',
        '9ce10e14-4537-450d-a82c-4e7339d47a6d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/d3.png',
        '2026-11-23 05:45:14.726603'
    ),
    (
        32,
        '',
        '9ce10e14-4537-450d-a82c-4e7339d47a6d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/e3.png',
        '2026-11-23 05:45:14.728660'
    ),
    (
        33,
        '',
        '9ce10e14-4537-450d-a82c-4e7339d47a6d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/2/f3.png',
        '2026-11-23 05:45:14.730769'
    ),
    (
        34,
        '',
        '7a9e73ce-7e83-4fe5-a97e-028c28ce7823',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/a1.png',
        '2026-11-23 05:45:14.734595'
    ),
    (
        35,
        '',
        '7a9e73ce-7e83-4fe5-a97e-028c28ce7823',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/b1.png',
        '2026-11-23 05:45:14.736584'
    ),
    (
        36,
        '',
        '7a9e73ce-7e83-4fe5-a97e-028c28ce7823',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/c1.png',
        '2026-11-23 05:45:14.738724'
    ),
    (
        37,
        '',
        '7a9e73ce-7e83-4fe5-a97e-028c28ce7823',
        1,
        'http://localhost:3005/uploads/soal-CIFT/3-page/d1.png',
        '2026-11-23 05:45:14.740741'
    ),
    (
        38,
        '',
        '7a9e73ce-7e83-4fe5-a97e-028c28ce7823',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/e1.png',
        '2026-11-23 05:45:14.742829'
    ),
    (
        39,
        '',
        '7a9e73ce-7e83-4fe5-a97e-028c28ce7823',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/f1.png',
        '2026-11-23 05:45:14.744653'
    ),
    (
        40,
        '',
        'a95e98da-0068-4c91-a165-0ea0c29aa5e6',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/a2.png',
        '2026-11-23 05:45:14.748134'
    ),
    (
        41,
        '',
        'a95e98da-0068-4c91-a165-0ea0c29aa5e6',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/b2.png',
        '2026-11-23 05:45:14.750040'
    ),
    (
        42,
        '',
        'a95e98da-0068-4c91-a165-0ea0c29aa5e6',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/c2.png',
        '2026-11-23 05:45:14.751941'
    ),
    (
        43,
        '',
        'a95e98da-0068-4c91-a165-0ea0c29aa5e6',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/d2.png',
        '2026-11-23 05:45:14.753970'
    ),
    (
        44,
        '',
        'a95e98da-0068-4c91-a165-0ea0c29aa5e6',
        1,
        'http://localhost:3005/uploads/soal-CIFT/3-page/e2.png',
        '2026-11-23 05:45:14.755783'
    ),
    (
        45,
        '',
        'a95e98da-0068-4c91-a165-0ea0c29aa5e6',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/f2.png',
        '2026-11-23 05:45:14.757590'
    ),
    (
        46,
        '',
        '57f08dfc-291b-479e-ad4b-d8dbd91688db',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/a3.png',
        '2026-11-23 05:45:14.761234'
    ),
    (
        47,
        '',
        '57f08dfc-291b-479e-ad4b-d8dbd91688db',
        1,
        'http://localhost:3005/uploads/soal-CIFT/3-page/b3.png',
        '2026-11-23 05:45:14.763239'
    ),
    (
        48,
        '',
        '57f08dfc-291b-479e-ad4b-d8dbd91688db',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/c3.png',
        '2026-11-23 05:45:14.764978'
    ),
    (
        49,
        '',
        '57f08dfc-291b-479e-ad4b-d8dbd91688db',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/d3.png',
        '2026-11-23 05:45:14.766804'
    ),
    (
        50,
        '',
        '57f08dfc-291b-479e-ad4b-d8dbd91688db',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/e3.png',
        '2026-11-23 05:45:14.768440'
    ),
    (
        51,
        '',
        '57f08dfc-291b-479e-ad4b-d8dbd91688db',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/f3.png',
        '2026-11-23 05:45:14.770239'
    ),
    (
        52,
        '',
        '9ac1bcfa-5d58-41ac-a967-2e256dafe895',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/a4.png',
        '2026-11-23 05:45:14.774118'
    ),
    (
        53,
        '',
        '9ac1bcfa-5d58-41ac-a967-2e256dafe895',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/b4.png',
        '2026-11-23 05:45:14.775864'
    ),
    (
        54,
        '',
        '9ac1bcfa-5d58-41ac-a967-2e256dafe895',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/c4.png',
        '2026-11-23 05:45:14.777300'
    ),
    (
        55,
        '',
        '9ac1bcfa-5d58-41ac-a967-2e256dafe895',
        1,
        'http://localhost:3005/uploads/soal-CIFT/3-page/d4.png',
        '2026-11-23 05:45:14.778823'
    ),
    (
        56,
        '',
        '9ac1bcfa-5d58-41ac-a967-2e256dafe895',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/e4.png',
        '2026-11-23 05:45:14.780386'
    ),
    (
        57,
        '',
        '9ac1bcfa-5d58-41ac-a967-2e256dafe895',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/f4.png',
        '2026-11-23 05:45:14.782096'
    ),
    (
        58,
        '',
        'bcc3db9b-40c9-4991-b7c0-5c2a7bf22a03',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/a5.png',
        '2026-11-23 05:45:14.785424'
    ),
    (
        59,
        '',
        'bcc3db9b-40c9-4991-b7c0-5c2a7bf22a03',
        1,
        'http://localhost:3005/uploads/soal-CIFT/3-page/b5.png',
        '2026-11-23 05:45:14.787070'
    ),
    (
        60,
        '',
        'bcc3db9b-40c9-4991-b7c0-5c2a7bf22a03',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/c5.png',
        '2026-11-23 05:45:14.790265'
    ),
    (
        61,
        '',
        'bcc3db9b-40c9-4991-b7c0-5c2a7bf22a03',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/d5.png',
        '2026-11-23 05:45:14.792427'
    ),
    (
        62,
        '',
        'bcc3db9b-40c9-4991-b7c0-5c2a7bf22a03',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/e5.png',
        '2026-11-23 05:45:14.794680'
    ),
    (
        63,
        '',
        'bcc3db9b-40c9-4991-b7c0-5c2a7bf22a03',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/f5.png',
        '2026-11-23 05:45:14.796537'
    ),
    (
        64,
        '',
        '9505e310-5e7a-4b96-a57f-bfc836622d59',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/a6.png',
        '2026-11-23 05:45:14.800256'
    ),
    (
        65,
        '',
        '9505e310-5e7a-4b96-a57f-bfc836622d59',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/b6.png',
        '2026-11-23 05:45:14.801843'
    ),
    (
        66,
        '',
        '9505e310-5e7a-4b96-a57f-bfc836622d59',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/c6.png',
        '2026-11-23 05:45:14.803551'
    ),
    (
        67,
        '',
        '9505e310-5e7a-4b96-a57f-bfc836622d59',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/d6.png',
        '2026-11-23 05:45:14.805109'
    ),
    (
        68,
        '',
        '9505e310-5e7a-4b96-a57f-bfc836622d59',
        0,
        'http://localhost:3005/uploads/soal-CIFT/3-page/e6.png',
        '2026-11-23 05:45:14.806719'
    ),
    (
        69,
        '',
        '9505e310-5e7a-4b96-a57f-bfc836622d59',
        1,
        'http://localhost:3005/uploads/soal-CIFT/3-page/f6.png',
        '2026-11-23 05:45:14.808202'
    ),
    (
        70,
        '',
        'cb9e7d02-4f00-485e-988c-b202581ed6fd',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/a1.png',
        '2026-11-23 05:45:14.811507'
    ),
    (
        71,
        '',
        'cb9e7d02-4f00-485e-988c-b202581ed6fd',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/b1.png',
        '2026-11-23 05:45:14.813166'
    ),
    (
        72,
        '',
        'cb9e7d02-4f00-485e-988c-b202581ed6fd',
        1,
        'http://localhost:3005/uploads/soal-CIFT/4-page/c1.png',
        '2026-11-23 05:45:14.815011'
    ),
    (
        73,
        '',
        'cb9e7d02-4f00-485e-988c-b202581ed6fd',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/d1.png',
        '2026-11-23 05:45:14.816647'
    ),
    (
        74,
        '',
        'cb9e7d02-4f00-485e-988c-b202581ed6fd',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/e1.png',
        '2026-11-23 05:45:14.818649'
    ),
    (
        75,
        '',
        'cb9e7d02-4f00-485e-988c-b202581ed6fd',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/f1.png',
        '2026-11-23 05:45:14.820645'
    ),
    (
        76,
        '',
        'cc08a3d2-1411-4f63-919e-3e13b413cc96',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/a2.png',
        '2026-11-23 05:45:14.824596'
    ),
    (
        77,
        '',
        'cc08a3d2-1411-4f63-919e-3e13b413cc96',
        1,
        'http://localhost:3005/uploads/soal-CIFT/4-page/b2.png',
        '2026-11-23 05:45:14.826565'
    ),
    (
        78,
        '',
        'cc08a3d2-1411-4f63-919e-3e13b413cc96',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/c2.png',
        '2026-11-23 05:45:14.828704'
    ),
    (
        79,
        '',
        'cc08a3d2-1411-4f63-919e-3e13b413cc96',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/d2.png',
        '2026-11-23 05:45:14.830903'
    ),
    (
        80,
        '',
        'cc08a3d2-1411-4f63-919e-3e13b413cc96',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/e2.png',
        '2026-11-23 05:45:14.833328'
    ),
    (
        81,
        '',
        'cc08a3d2-1411-4f63-919e-3e13b413cc96',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/f2.png',
        '2026-11-23 05:45:14.835203'
    ),
    (
        82,
        '',
        '016b14c4-5c6f-4185-a5bb-50819805ce28',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/a3.png',
        '2026-11-23 05:45:14.839609'
    ),
    (
        83,
        '',
        '016b14c4-5c6f-4185-a5bb-50819805ce28',
        1,
        'http://localhost:3005/uploads/soal-CIFT/4-page/b3.png',
        '2026-11-23 05:45:14.841517'
    ),
    (
        84,
        '',
        '016b14c4-5c6f-4185-a5bb-50819805ce28',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/c3.png',
        '2026-11-23 05:45:14.843512'
    ),
    (
        85,
        '',
        '016b14c4-5c6f-4185-a5bb-50819805ce28',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/d3.png',
        '2026-11-23 05:45:14.845457'
    ),
    (
        86,
        '',
        '016b14c4-5c6f-4185-a5bb-50819805ce28',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/e3.png',
        '2026-11-23 05:45:14.847478'
    ),
    (
        87,
        '',
        '016b14c4-5c6f-4185-a5bb-50819805ce28',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/f3.png',
        '2026-11-23 05:45:14.849542'
    ),
    (
        88,
        '',
        'b8726341-106a-40a8-a841-f232d2de97a5',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/a4.png',
        '2026-11-23 05:45:14.853585'
    ),
    (
        89,
        '',
        'b8726341-106a-40a8-a841-f232d2de97a5',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/b4.png',
        '2026-11-23 05:45:14.855446'
    ),
    (
        90,
        '',
        'b8726341-106a-40a8-a841-f232d2de97a5',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/c4.png',
        '2026-11-23 05:45:14.857630'
    ),
    (
        91,
        '',
        'b8726341-106a-40a8-a841-f232d2de97a5',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/d4.png',
        '2026-11-23 05:45:14.859687'
    ),
    (
        92,
        '',
        'b8726341-106a-40a8-a841-f232d2de97a5',
        1,
        'http://localhost:3005/uploads/soal-CIFT/4-page/e4.png',
        '2026-11-23 05:45:14.861609'
    ),
    (
        93,
        '',
        'b8726341-106a-40a8-a841-f232d2de97a5',
        0,
        'http://localhost:3005/uploads/soal-CIFT/4-page/f4.png',
        '2026-11-23 05:45:14.863627'
    ),
    (
        94,
        '',
        '5f876643-c575-432a-a7d8-b323820d217d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/5-page/a1.png',
        '2026-11-23 05:45:14.869720'
    ),
    (
        95,
        '',
        '5f876643-c575-432a-a7d8-b323820d217d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/5-page/b1.png',
        '2026-11-23 05:45:14.871692'
    ),
    (
        96,
        '',
        '5f876643-c575-432a-a7d8-b323820d217d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/5-page/c1.png',
        '2026-11-23 05:45:14.873484'
    ),
    (
        97,
        '',
        '5f876643-c575-432a-a7d8-b323820d217d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/5-page/d1.png',
        '2026-11-23 05:45:14.875585'
    ),
    (
        98,
        '',
        '5f876643-c575-432a-a7d8-b323820d217d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/5-page/e1.png',
        '2026-11-23 05:45:14.877572'
    ),
    (
        99,
        '',
        'fcb075b6-08ad-4639-9cc5-44f6eedeff11',
        0,
        'http://localhost:3005/uploads/soal-CIFT/5-page/a2.png',
        '2026-11-23 05:45:14.881661'
    ),
    (
        100,
        '',
        'fcb075b6-08ad-4639-9cc5-44f6eedeff11',
        0,
        'http://localhost:3005/uploads/soal-CIFT/5-page/b2.png',
        '2026-11-23 05:45:14.883620'
    ),
    (
        101,
        '',
        'fcb075b6-08ad-4639-9cc5-44f6eedeff11',
        0,
        'http://localhost:3005/uploads/soal-CIFT/5-page/c2.png',
        '2026-11-23 05:45:14.885526'
    ),
    (
        102,
        '',
        'fcb075b6-08ad-4639-9cc5-44f6eedeff11',
        0,
        'http://localhost:3005/uploads/soal-CIFT/5-page/d2.png',
        '2026-11-23 05:45:14.887495'
    ),
    (
        103,
        '',
        'fcb075b6-08ad-4639-9cc5-44f6eedeff11',
        0,
        'http://localhost:3005/uploads/soal-CIFT/5-page/e2.png',
        '2026-11-23 05:45:14.889513'
    ),
    (
        104,
        '',
        'b0c9661a-0b2b-4184-a75d-e3e33ece873e',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/a1.png',
        '2026-11-23 05:45:14.896143'
    ),
    (
        105,
        '',
        'b0c9661a-0b2b-4184-a75d-e3e33ece873e',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/b1.png',
        '2026-11-23 05:45:14.898023'
    ),
    (
        106,
        '',
        'b0c9661a-0b2b-4184-a75d-e3e33ece873e',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/c1.png',
        '2026-11-23 05:45:14.900269'
    ),
    (
        107,
        '',
        'b0c9661a-0b2b-4184-a75d-e3e33ece873e',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/d1.png',
        '2026-11-23 05:45:14.902356'
    ),
    (
        108,
        '',
        'b0c9661a-0b2b-4184-a75d-e3e33ece873e',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/e1.png',
        '2026-11-23 05:45:14.904355'
    ),
    (
        109,
        '',
        '2b8139eb-eb6c-471e-bb25-278627b36967',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/a2.png',
        '2026-11-23 05:45:14.908491'
    ),
    (
        110,
        '',
        '2b8139eb-eb6c-471e-bb25-278627b36967',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/b2.png',
        '2026-11-23 05:45:14.910456'
    ),
    (
        111,
        '',
        '2b8139eb-eb6c-471e-bb25-278627b36967',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/c2.png',
        '2026-11-23 05:45:14.912460'
    ),
    (
        112,
        '',
        '2b8139eb-eb6c-471e-bb25-278627b36967',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/d2.png',
        '2026-11-23 05:45:14.914406'
    ),
    (
        113,
        '',
        '2b8139eb-eb6c-471e-bb25-278627b36967',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/e2.png',
        '2026-11-23 05:45:14.916203'
    ),
    (
        114,
        '',
        'c6349d62-e7ed-4882-9658-01e6c8385dca',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/a3.png',
        '2026-11-23 05:45:14.920309'
    ),
    (
        115,
        '',
        'c6349d62-e7ed-4882-9658-01e6c8385dca',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/b3.png',
        '2026-11-23 05:45:14.922268'
    ),
    (
        116,
        '',
        'c6349d62-e7ed-4882-9658-01e6c8385dca',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/c3.png',
        '2026-11-23 05:45:14.924175'
    ),
    (
        117,
        '',
        'c6349d62-e7ed-4882-9658-01e6c8385dca',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/d3.png',
        '2026-11-23 05:45:14.926322'
    ),
    (
        118,
        '',
        'c6349d62-e7ed-4882-9658-01e6c8385dca',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/e3.png',
        '2026-11-23 05:45:14.928321'
    ),
    (
        119,
        '',
        '36da9bde-ab39-4761-8d58-67e50c8c582a',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/a4.png',
        '2026-11-23 05:45:14.932504'
    ),
    (
        120,
        '',
        '36da9bde-ab39-4761-8d58-67e50c8c582a',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/b4.png',
        '2026-11-23 05:45:14.934324'
    ),
    (
        121,
        '',
        '36da9bde-ab39-4761-8d58-67e50c8c582a',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/c4.png',
        '2026-11-23 05:45:14.936203'
    ),
    (
        122,
        '',
        '36da9bde-ab39-4761-8d58-67e50c8c582a',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/d4.png',
        '2026-11-23 05:45:14.938338'
    ),
    (
        123,
        '',
        '36da9bde-ab39-4761-8d58-67e50c8c582a',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/e4.png',
        '2026-11-23 05:45:14.940431'
    ),
    (
        124,
        '',
        'c9be43d1-7b74-42e7-9495-761283fd4d86',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/a5.png',
        '2026-11-23 05:45:14.944378'
    ),
    (
        125,
        '',
        'c9be43d1-7b74-42e7-9495-761283fd4d86',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/b5.png',
        '2026-11-23 05:45:14.946439'
    ),
    (
        126,
        '',
        'c9be43d1-7b74-42e7-9495-761283fd4d86',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/c5.png',
        '2026-11-23 05:45:14.948428'
    ),
    (
        127,
        '',
        'c9be43d1-7b74-42e7-9495-761283fd4d86',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/d5.png',
        '2026-11-23 05:45:14.956800'
    ),
    (
        128,
        '',
        'c9be43d1-7b74-42e7-9495-761283fd4d86',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/e5.png',
        '2026-11-23 05:45:14.959208'
    ),
    (
        129,
        '',
        '86db3c25-c401-4bdc-9ed6-8b6977211ec4',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/a6.png',
        '2026-11-23 05:45:14.963782'
    ),
    (
        130,
        '',
        '86db3c25-c401-4bdc-9ed6-8b6977211ec4',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/b6.png',
        '2026-11-23 05:45:14.965779'
    ),
    (
        131,
        '',
        '86db3c25-c401-4bdc-9ed6-8b6977211ec4',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/c6.png',
        '2026-11-23 05:45:14.967960'
    ),
    (
        132,
        '',
        '86db3c25-c401-4bdc-9ed6-8b6977211ec4',
        1,
        'http://localhost:3005/uploads/soal-CIFT/6-page/d6.png',
        '2026-11-23 05:45:14.970210'
    ),
    (
        133,
        '',
        '86db3c25-c401-4bdc-9ed6-8b6977211ec4',
        0,
        'http://localhost:3005/uploads/soal-CIFT/6-page/e6.png',
        '2026-11-23 05:45:14.972392'
    ),
    (
        134,
        '',
        '8a5567fd-2de2-41be-a0cb-9ebdf3de982e',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/a1.png',
        '2026-11-23 05:45:14.976354'
    ),
    (
        135,
        '',
        '8a5567fd-2de2-41be-a0cb-9ebdf3de982e',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/b1.png',
        '2026-11-23 05:45:14.978063'
    ),
    (
        136,
        '',
        '8a5567fd-2de2-41be-a0cb-9ebdf3de982e',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/c1.png',
        '2026-11-23 05:45:14.979958'
    ),
    (
        137,
        '',
        '8a5567fd-2de2-41be-a0cb-9ebdf3de982e',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/d1.png',
        '2026-11-23 05:45:14.982103'
    ),
    (
        138,
        '',
        '8a5567fd-2de2-41be-a0cb-9ebdf3de982e',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/e1.png',
        '2026-11-23 05:45:14.983926'
    ),
    (
        139,
        '',
        '15d9c1a6-f0f5-4f69-b5c0-414dc794fac7',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/a2.png',
        '2026-11-23 05:45:14.988411'
    ),
    (
        140,
        '',
        '15d9c1a6-f0f5-4f69-b5c0-414dc794fac7',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/b2.png',
        '2026-11-23 05:45:14.990272'
    ),
    (
        141,
        '',
        '15d9c1a6-f0f5-4f69-b5c0-414dc794fac7',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/c2.png',
        '2026-11-23 05:45:14.992104'
    ),
    (
        142,
        '',
        '15d9c1a6-f0f5-4f69-b5c0-414dc794fac7',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/d2.png',
        '2026-11-23 05:45:14.994258'
    ),
    (
        143,
        '',
        '15d9c1a6-f0f5-4f69-b5c0-414dc794fac7',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/e2.png',
        '2026-11-23 05:45:14.996470'
    ),
    (
        144,
        '',
        '6ce3fda1-13ab-4765-a6b7-ad5605d58a9f',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/a3.png',
        '2026-11-23 05:45:15.000750'
    ),
    (
        145,
        '',
        '6ce3fda1-13ab-4765-a6b7-ad5605d58a9f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/b3.png',
        '2026-11-23 05:45:15.002552'
    ),
    (
        146,
        '',
        '6ce3fda1-13ab-4765-a6b7-ad5605d58a9f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/c3.png',
        '2026-11-23 05:45:15.004396'
    ),
    (
        147,
        '',
        '6ce3fda1-13ab-4765-a6b7-ad5605d58a9f',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/d3.png',
        '2026-11-23 05:45:15.008024'
    ),
    (
        148,
        '',
        '6ce3fda1-13ab-4765-a6b7-ad5605d58a9f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/e3.png',
        '2026-11-23 05:45:15.010426'
    ),
    (
        149,
        '',
        '01f76120-7f9b-4c4b-9f8b-0f99725d0b2a',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/a4.png',
        '2026-11-23 05:45:15.014201'
    ),
    (
        150,
        '',
        '01f76120-7f9b-4c4b-9f8b-0f99725d0b2a',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/b4.png',
        '2026-11-23 05:45:15.016108'
    ),
    (
        151,
        '',
        '01f76120-7f9b-4c4b-9f8b-0f99725d0b2a',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/c4.png',
        '2026-11-23 05:45:15.019058'
    ),
    (
        152,
        '',
        '01f76120-7f9b-4c4b-9f8b-0f99725d0b2a',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/d4.png',
        '2026-11-23 05:45:15.021243'
    ),
    (
        153,
        '',
        '01f76120-7f9b-4c4b-9f8b-0f99725d0b2a',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/e4.png',
        '2026-11-23 05:45:15.023657'
    ),
    (
        154,
        '',
        '4a0ae4a8-b6d1-4e2e-a062-0cd3e1cae534',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/a5.png',
        '2026-11-23 05:45:15.027735'
    ),
    (
        155,
        '',
        '4a0ae4a8-b6d1-4e2e-a062-0cd3e1cae534',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/b5.png',
        '2026-11-23 05:45:15.029521'
    ),
    (
        156,
        '',
        '4a0ae4a8-b6d1-4e2e-a062-0cd3e1cae534',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/c5.png',
        '2026-11-23 05:45:15.031216'
    ),
    (
        157,
        '',
        '4a0ae4a8-b6d1-4e2e-a062-0cd3e1cae534',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/d5.png',
        '2026-11-23 05:45:15.033354'
    ),
    (
        158,
        '',
        '4a0ae4a8-b6d1-4e2e-a062-0cd3e1cae534',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/e5.png',
        '2026-11-23 05:45:15.035372'
    ),
    (
        159,
        '',
        '4ac825eb-929b-4b4b-9b3b-48aeddc6ed61',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/a6.png',
        '2026-11-23 05:45:15.039493'
    ),
    (
        160,
        '',
        '4ac825eb-929b-4b4b-9b3b-48aeddc6ed61',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/b6.png',
        '2026-11-23 05:45:15.041558'
    ),
    (
        161,
        '',
        '4ac825eb-929b-4b4b-9b3b-48aeddc6ed61',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/c6.png',
        '2026-11-23 05:45:15.043549'
    ),
    (
        162,
        '',
        '4ac825eb-929b-4b4b-9b3b-48aeddc6ed61',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/d6.png',
        '2026-11-23 05:45:15.047048'
    ),
    (
        163,
        '',
        '4ac825eb-929b-4b4b-9b3b-48aeddc6ed61',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/e6.png',
        '2026-11-23 05:45:15.049256'
    ),
    (
        164,
        '',
        'cae0c524-28e0-4fe7-adc7-fc1d48d818af',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/a7.png',
        '2026-11-23 05:45:15.053789'
    ),
    (
        165,
        '',
        'cae0c524-28e0-4fe7-adc7-fc1d48d818af',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/b7.png',
        '2026-11-23 05:45:15.056328'
    ),
    (
        166,
        '',
        'cae0c524-28e0-4fe7-adc7-fc1d48d818af',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/c7.png',
        '2026-11-23 05:45:15.058466'
    ),
    (
        167,
        '',
        'cae0c524-28e0-4fe7-adc7-fc1d48d818af',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/d7.png',
        '2026-11-23 05:45:15.060544'
    ),
    (
        168,
        '',
        'cae0c524-28e0-4fe7-adc7-fc1d48d818af',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/e7.png',
        '2026-11-23 05:45:15.062688'
    ),
    (
        169,
        '',
        '5a3a71fe-879a-4bcf-ab39-e7f6be92f535',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/a8.png',
        '2026-11-23 05:45:15.067181'
    ),
    (
        170,
        '',
        '5a3a71fe-879a-4bcf-ab39-e7f6be92f535',
        1,
        'http://localhost:3005/uploads/soal-CIFT/7-page/b8.png',
        '2026-11-23 05:45:15.069240'
    ),
    (
        171,
        '',
        '5a3a71fe-879a-4bcf-ab39-e7f6be92f535',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/c8.png',
        '2026-11-23 05:45:15.071701'
    ),
    (
        172,
        '',
        '5a3a71fe-879a-4bcf-ab39-e7f6be92f535',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/d8.png',
        '2026-11-23 05:45:15.073689'
    ),
    (
        173,
        '',
        '5a3a71fe-879a-4bcf-ab39-e7f6be92f535',
        0,
        'http://localhost:3005/uploads/soal-CIFT/7-page/e8.png',
        '2026-11-23 05:45:15.075826'
    ),
    (
        174,
        '',
        '8d6c2e5e-3fc6-4ffd-b00b-6bf25c0f0342',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/a1.png',
        '2026-11-23 05:45:15.082409'
    ),
    (
        175,
        '',
        '8d6c2e5e-3fc6-4ffd-b00b-6bf25c0f0342',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/b1.png',
        '2026-11-23 05:45:15.084437'
    ),
    (
        176,
        '',
        '8d6c2e5e-3fc6-4ffd-b00b-6bf25c0f0342',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/c1.png',
        '2026-11-23 05:45:15.086770'
    ),
    (
        177,
        '',
        '8d6c2e5e-3fc6-4ffd-b00b-6bf25c0f0342',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/d1.png',
        '2026-11-23 05:45:15.088600'
    ),
    (
        178,
        '',
        '8d6c2e5e-3fc6-4ffd-b00b-6bf25c0f0342',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/e1.png',
        '2026-11-23 05:45:15.090624'
    ),
    (
        179,
        '',
        '8d6c2e5e-3fc6-4ffd-b00b-6bf25c0f0342',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/f1.png',
        '2026-11-23 05:45:15.092546'
    ),
    (
        180,
        '',
        '04560cea-8bcc-4cfc-9d70-c482be80fea5',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/a2.png',
        '2026-11-23 05:45:15.096991'
    ),
    (
        181,
        '',
        '04560cea-8bcc-4cfc-9d70-c482be80fea5',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/b2.png',
        '2026-11-23 05:45:15.098972'
    ),
    (
        182,
        '',
        '04560cea-8bcc-4cfc-9d70-c482be80fea5',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/c2.png',
        '2026-11-23 05:45:15.100946'
    ),
    (
        183,
        '',
        '04560cea-8bcc-4cfc-9d70-c482be80fea5',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/d2.png',
        '2026-11-23 05:45:15.102855'
    ),
    (
        184,
        '',
        '04560cea-8bcc-4cfc-9d70-c482be80fea5',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/e2.png',
        '2026-11-23 05:45:15.104526'
    ),
    (
        185,
        '',
        '04560cea-8bcc-4cfc-9d70-c482be80fea5',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/f2.png',
        '2026-11-23 05:45:15.106206'
    ),
    (
        186,
        '',
        '1aa2e55c-4c18-4bcf-876d-90a903781428',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/a3.png',
        '2026-11-23 05:45:15.110291'
    ),
    (
        187,
        '',
        '1aa2e55c-4c18-4bcf-876d-90a903781428',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/b3.png',
        '2026-11-23 05:45:15.112462'
    ),
    (
        188,
        '',
        '1aa2e55c-4c18-4bcf-876d-90a903781428',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/c3.png',
        '2026-11-23 05:45:15.114446'
    ),
    (
        189,
        '',
        '1aa2e55c-4c18-4bcf-876d-90a903781428',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/d3.png',
        '2026-11-23 05:45:15.116514'
    ),
    (
        190,
        '',
        '1aa2e55c-4c18-4bcf-876d-90a903781428',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/e3.png',
        '2026-11-23 05:45:15.118710'
    ),
    (
        191,
        '',
        '1aa2e55c-4c18-4bcf-876d-90a903781428',
        0,
        'http://localhost:3005/uploads/soal-CIFT/8-page/f3.png',
        '2026-11-23 05:45:15.120615'
    ),
    (
        192,
        '',
        'ed45eccc-6566-40ff-8e96-66ee5de268f8',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/a1.png',
        '2026-11-23 05:45:15.126713'
    ),
    (
        193,
        '',
        'ed45eccc-6566-40ff-8e96-66ee5de268f8',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/b1.png',
        '2026-11-23 05:45:15.128506'
    ),
    (
        194,
        '',
        'ed45eccc-6566-40ff-8e96-66ee5de268f8',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/c1.png',
        '2026-11-23 05:45:15.130534'
    ),
    (
        195,
        '',
        'ed45eccc-6566-40ff-8e96-66ee5de268f8',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/d1.png',
        '2026-11-23 05:45:15.132629'
    ),
    (
        196,
        '',
        'ed45eccc-6566-40ff-8e96-66ee5de268f8',
        1,
        'http://localhost:3005/uploads/soal-CIFT/9-page/e1.png',
        '2026-11-23 05:45:15.136512'
    ),
    (
        197,
        '',
        'ed45eccc-6566-40ff-8e96-66ee5de268f8',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/f1.png',
        '2026-11-23 05:45:15.140120'
    ),
    (
        198,
        '',
        '689e1f45-8ebb-40e1-bf86-7e6e5e19308e',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/a2.png',
        '2026-11-23 05:45:15.145159'
    ),
    (
        199,
        '',
        '689e1f45-8ebb-40e1-bf86-7e6e5e19308e',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/b2.png',
        '2026-11-23 05:45:15.147581'
    ),
    (
        200,
        '',
        '689e1f45-8ebb-40e1-bf86-7e6e5e19308e',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/c2.png',
        '2026-11-23 05:45:15.149788'
    ),
    (
        201,
        '',
        '689e1f45-8ebb-40e1-bf86-7e6e5e19308e',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/d2.png',
        '2026-11-23 05:45:15.151836'
    ),
    (
        202,
        '',
        '689e1f45-8ebb-40e1-bf86-7e6e5e19308e',
        1,
        'http://localhost:3005/uploads/soal-CIFT/9-page/e2.png',
        '2026-11-23 05:45:15.154554'
    ),
    (
        203,
        '',
        '689e1f45-8ebb-40e1-bf86-7e6e5e19308e',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/f2.png',
        '2026-11-23 05:45:15.156481'
    ),
    (
        204,
        '',
        '9c418452-c904-4278-b3e9-05c6c7de5084',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/a3.png',
        '2026-11-23 05:45:15.160703'
    ),
    (
        205,
        '',
        '9c418452-c904-4278-b3e9-05c6c7de5084',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/b3.png',
        '2026-11-23 05:45:15.162563'
    ),
    (
        206,
        '',
        '9c418452-c904-4278-b3e9-05c6c7de5084',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/c3.png',
        '2026-11-23 05:45:15.164472'
    ),
    (
        207,
        '',
        '9c418452-c904-4278-b3e9-05c6c7de5084',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/d3.png',
        '2026-11-23 05:45:15.166165'
    ),
    (
        208,
        '',
        '9c418452-c904-4278-b3e9-05c6c7de5084',
        1,
        'http://localhost:3005/uploads/soal-CIFT/9-page/e3.png',
        '2026-11-23 05:45:15.168460'
    ),
    (
        209,
        '',
        '9c418452-c904-4278-b3e9-05c6c7de5084',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/f3.png',
        '2026-11-23 05:45:15.170307'
    ),
    (
        210,
        '',
        '8f9d5bb8-8bf5-4735-9c06-02918df78f70',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/a4.png',
        '2026-11-23 05:45:15.174559'
    ),
    (
        211,
        '',
        '8f9d5bb8-8bf5-4735-9c06-02918df78f70',
        1,
        'http://localhost:3005/uploads/soal-CIFT/9-page/b4.png',
        '2026-11-23 05:45:15.176849'
    ),
    (
        212,
        '',
        '8f9d5bb8-8bf5-4735-9c06-02918df78f70',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/c4.png',
        '2026-11-23 05:45:15.179093'
    ),
    (
        213,
        '',
        '8f9d5bb8-8bf5-4735-9c06-02918df78f70',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/d4.png',
        '2026-11-23 05:45:15.181211'
    ),
    (
        214,
        '',
        '8f9d5bb8-8bf5-4735-9c06-02918df78f70',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/e4.png',
        '2026-11-23 05:45:15.183096'
    ),
    (
        215,
        '',
        '8f9d5bb8-8bf5-4735-9c06-02918df78f70',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/f4.png',
        '2026-11-23 05:45:15.185131'
    ),
    (
        216,
        '',
        '647cc2f3-f5f4-449e-8b1d-e16637e4b9f4',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/a5.png',
        '2026-11-23 05:45:15.189136'
    ),
    (
        217,
        '',
        '647cc2f3-f5f4-449e-8b1d-e16637e4b9f4',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/b5.png',
        '2026-11-23 05:45:15.191015'
    ),
    (
        218,
        '',
        '647cc2f3-f5f4-449e-8b1d-e16637e4b9f4',
        1,
        'http://localhost:3005/uploads/soal-CIFT/9-page/c5.png',
        '2026-11-23 05:45:15.194478'
    ),
    (
        219,
        '',
        '647cc2f3-f5f4-449e-8b1d-e16637e4b9f4',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/d5.png',
        '2026-11-23 05:45:15.196364'
    ),
    (
        220,
        '',
        '647cc2f3-f5f4-449e-8b1d-e16637e4b9f4',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/e5.png',
        '2026-11-23 05:45:15.198472'
    ),
    (
        221,
        '',
        '647cc2f3-f5f4-449e-8b1d-e16637e4b9f4',
        0,
        'http://localhost:3005/uploads/soal-CIFT/9-page/f5.png',
        '2026-11-23 05:45:15.200463'
    ),
    (
        222,
        '',
        'a8249e55-28c9-484f-a8cc-11668236e96f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/a1.png',
        '2026-11-23 05:45:15.204175'
    ),
    (
        223,
        '',
        'a8249e55-28c9-484f-a8cc-11668236e96f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/b1.png',
        '2026-11-23 05:45:15.206016'
    ),
    (
        224,
        '',
        'a8249e55-28c9-484f-a8cc-11668236e96f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/c1.png',
        '2026-11-23 05:45:15.208025'
    ),
    (
        225,
        '',
        'a8249e55-28c9-484f-a8cc-11668236e96f',
        1,
        'http://localhost:3005/uploads/soal-CIFT/10-page/d1.png',
        '2026-11-23 05:45:15.210019'
    ),
    (
        226,
        '',
        'a8249e55-28c9-484f-a8cc-11668236e96f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/e1.png',
        '2026-11-23 05:45:15.211749'
    ),
    (
        227,
        '',
        'a8249e55-28c9-484f-a8cc-11668236e96f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/f1.png',
        '2026-11-23 05:45:15.213492'
    ),
    (
        228,
        '',
        '8dd35c61-f1ca-4a02-ad25-87b625db8dd9',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/a2.png',
        '2026-11-23 05:45:15.217593'
    ),
    (
        229,
        '',
        '8dd35c61-f1ca-4a02-ad25-87b625db8dd9',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/b2.png',
        '2026-11-23 05:45:15.219317'
    ),
    (
        230,
        '',
        '8dd35c61-f1ca-4a02-ad25-87b625db8dd9',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/c2.png',
        '2026-11-23 05:45:15.221360'
    ),
    (
        231,
        '',
        '8dd35c61-f1ca-4a02-ad25-87b625db8dd9',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/d2.png',
        '2026-11-23 05:45:15.223360'
    ),
    (
        232,
        '',
        '8dd35c61-f1ca-4a02-ad25-87b625db8dd9',
        1,
        'http://localhost:3005/uploads/soal-CIFT/10-page/e2.png',
        '2026-11-23 05:45:15.225510'
    ),
    (
        233,
        '',
        '8dd35c61-f1ca-4a02-ad25-87b625db8dd9',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/f2.png',
        '2026-11-23 05:45:15.230921'
    ),
    (
        234,
        '',
        'd72b28b1-51f7-4f2c-8289-9ac3620afb29',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/a3.png',
        '2026-11-23 05:45:15.235807'
    ),
    (
        235,
        '',
        'd72b28b1-51f7-4f2c-8289-9ac3620afb29',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/b3.png',
        '2026-11-23 05:45:15.238436'
    ),
    (
        236,
        '',
        'd72b28b1-51f7-4f2c-8289-9ac3620afb29',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/c3.png',
        '2026-11-23 05:45:15.240628'
    ),
    (
        237,
        '',
        'd72b28b1-51f7-4f2c-8289-9ac3620afb29',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/d3.png',
        '2026-11-23 05:45:15.242779'
    ),
    (
        238,
        '',
        'd72b28b1-51f7-4f2c-8289-9ac3620afb29',
        1,
        'http://localhost:3005/uploads/soal-CIFT/10-page/e3.png',
        '2026-11-23 05:45:15.245058'
    ),
    (
        239,
        '',
        'd72b28b1-51f7-4f2c-8289-9ac3620afb29',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/f3.png',
        '2026-11-23 05:45:15.247355'
    ),
    (
        240,
        '',
        'df792696-caf4-4b21-bce9-144287d8afd9',
        1,
        'http://localhost:3005/uploads/soal-CIFT/10-page/a4.png',
        '2026-11-23 05:45:15.251451'
    ),
    (
        241,
        '',
        'df792696-caf4-4b21-bce9-144287d8afd9',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/b4.png',
        '2026-11-23 05:45:15.253675'
    ),
    (
        242,
        '',
        'df792696-caf4-4b21-bce9-144287d8afd9',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/c4.png',
        '2026-11-23 05:45:15.255796'
    ),
    (
        243,
        '',
        'df792696-caf4-4b21-bce9-144287d8afd9',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/d4.png',
        '2026-11-23 05:45:15.257891'
    ),
    (
        244,
        '',
        'df792696-caf4-4b21-bce9-144287d8afd9',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/e4.png',
        '2026-11-23 05:45:15.259971'
    ),
    (
        245,
        '',
        'df792696-caf4-4b21-bce9-144287d8afd9',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/f4.png',
        '2026-11-23 05:45:15.262136'
    ),
    (
        246,
        '',
        '226b18c6-19ad-4ca5-95c0-303772b70d66',
        1,
        'http://localhost:3005/uploads/soal-CIFT/10-page/a5.png',
        '2026-11-23 05:45:15.266478'
    ),
    (
        247,
        '',
        '226b18c6-19ad-4ca5-95c0-303772b70d66',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/b5.png',
        '2026-11-23 05:45:15.268427'
    ),
    (
        248,
        '',
        '226b18c6-19ad-4ca5-95c0-303772b70d66',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/c5.png',
        '2026-11-23 05:45:15.270406'
    ),
    (
        249,
        '',
        '226b18c6-19ad-4ca5-95c0-303772b70d66',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/d5.png',
        '2026-11-23 05:45:15.272496'
    ),
    (
        250,
        '',
        '226b18c6-19ad-4ca5-95c0-303772b70d66',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/e5.png',
        '2026-11-23 05:45:15.274357'
    ),
    (
        251,
        '',
        '226b18c6-19ad-4ca5-95c0-303772b70d66',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/f5.png',
        '2026-11-23 05:45:15.276298'
    ),
    (
        252,
        '',
        '2c467bf5-4644-4642-b84b-245803e72c27',
        1,
        'http://localhost:3005/uploads/soal-CIFT/10-page/a6.png',
        '2026-11-23 05:45:15.280362'
    ),
    (
        253,
        '',
        '2c467bf5-4644-4642-b84b-245803e72c27',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/b6.png',
        '2026-11-23 05:45:15.282350'
    ),
    (
        254,
        '',
        '2c467bf5-4644-4642-b84b-245803e72c27',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/c6.png',
        '2026-11-23 05:45:15.284448'
    ),
    (
        255,
        '',
        '2c467bf5-4644-4642-b84b-245803e72c27',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/d6.png',
        '2026-11-23 05:45:15.286543'
    ),
    (
        256,
        '',
        '2c467bf5-4644-4642-b84b-245803e72c27',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/e6.png',
        '2026-11-23 05:45:15.288368'
    ),
    (
        257,
        '',
        '2c467bf5-4644-4642-b84b-245803e72c27',
        1,
        'http://localhost:3005/uploads/soal-CIFT/10-page/f6.png',
        '2026-11-23 05:45:15.290333'
    ),
    (
        258,
        '',
        '5ebb737a-ad6e-4af1-a9a5-139d253b9ad1',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/a7.png',
        '2026-11-23 05:45:15.294586'
    ),
    (
        259,
        '',
        '5ebb737a-ad6e-4af1-a9a5-139d253b9ad1',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/b7.png',
        '2026-11-23 05:45:15.296455'
    ),
    (
        260,
        '',
        '5ebb737a-ad6e-4af1-a9a5-139d253b9ad1',
        1,
        'http://localhost:3005/uploads/soal-CIFT/10-page/c7.png',
        '2026-11-23 05:45:15.298306'
    ),
    (
        261,
        '',
        '5ebb737a-ad6e-4af1-a9a5-139d253b9ad1',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/d7.png',
        '2026-11-23 05:45:15.300381'
    ),
    (
        262,
        '',
        '5ebb737a-ad6e-4af1-a9a5-139d253b9ad1',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/e7.png',
        '2026-11-23 05:45:15.302154'
    ),
    (
        263,
        '',
        '5ebb737a-ad6e-4af1-a9a5-139d253b9ad1',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/f7.png',
        '2026-11-23 05:45:15.304198'
    ),
    (
        264,
        '',
        '4f20af21-8289-4092-ac98-5ac0fd611e9c',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/a8.png',
        '2026-11-23 05:45:15.308060'
    ),
    (
        265,
        '',
        '4f20af21-8289-4092-ac98-5ac0fd611e9c',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/b8.png',
        '2026-11-23 05:45:15.310082'
    ),
    (
        266,
        '',
        '4f20af21-8289-4092-ac98-5ac0fd611e9c',
        1,
        'http://localhost:3005/uploads/soal-CIFT/10-page/c8.png',
        '2026-11-23 05:45:15.312254'
    ),
    (
        267,
        '',
        '4f20af21-8289-4092-ac98-5ac0fd611e9c',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/d8.png',
        '2026-11-23 05:45:15.314299'
    ),
    (
        268,
        '',
        '4f20af21-8289-4092-ac98-5ac0fd611e9c',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/e8.png',
        '2026-11-23 05:45:15.316123'
    ),
    (
        269,
        '',
        '4f20af21-8289-4092-ac98-5ac0fd611e9c',
        0,
        'http://localhost:3005/uploads/soal-CIFT/10-page/f8.png',
        '2026-11-23 05:45:15.318617'
    ),
    (
        270,
        '',
        '403a1944-89c3-405b-ae4e-b811e44961c8',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/a1.png',
        '2026-11-23 05:45:15.324587'
    ),
    (
        271,
        '',
        '403a1944-89c3-405b-ae4e-b811e44961c8',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/b1.png',
        '2026-11-23 05:45:15.326227'
    ),
    (
        272,
        '',
        '403a1944-89c3-405b-ae4e-b811e44961c8',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/c1.png',
        '2026-11-23 05:45:15.328581'
    ),
    (
        273,
        '',
        '403a1944-89c3-405b-ae4e-b811e44961c8',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/d1.png',
        '2026-11-23 05:45:15.330534'
    ),
    (
        274,
        '',
        '403a1944-89c3-405b-ae4e-b811e44961c8',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/e1.png',
        '2026-11-23 05:45:15.332453'
    ),
    (
        275,
        '',
        '15b24b5e-8e4a-419e-aac4-936c6e928100',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/a2.png',
        '2026-11-23 05:45:15.336475'
    ),
    (
        276,
        '',
        '15b24b5e-8e4a-419e-aac4-936c6e928100',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/b2.png',
        '2026-11-23 05:45:15.338653'
    ),
    (
        277,
        '',
        '15b24b5e-8e4a-419e-aac4-936c6e928100',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/c2.png',
        '2026-11-23 05:45:15.340759'
    ),
    (
        278,
        '',
        '15b24b5e-8e4a-419e-aac4-936c6e928100',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/d2.png',
        '2026-11-23 05:45:15.342574'
    ),
    (
        279,
        '',
        '15b24b5e-8e4a-419e-aac4-936c6e928100',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/e2.png',
        '2026-11-23 05:45:15.344408'
    ),
    (
        280,
        '',
        'b1a81b60-5e3f-476f-8895-4f737436f701',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/a3.png',
        '2026-11-23 05:45:15.348487'
    ),
    (
        281,
        '',
        'b1a81b60-5e3f-476f-8895-4f737436f701',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/b3.png',
        '2026-11-23 05:45:15.350401'
    ),
    (
        282,
        '',
        'b1a81b60-5e3f-476f-8895-4f737436f701',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/c3.png',
        '2026-11-23 05:45:15.352441'
    ),
    (
        283,
        '',
        'b1a81b60-5e3f-476f-8895-4f737436f701',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/d3.png',
        '2026-11-23 05:45:15.354494'
    ),
    (
        284,
        '',
        'b1a81b60-5e3f-476f-8895-4f737436f701',
        0,
        'http://localhost:3005/uploads/soal-CIFT/11-page/e3.png',
        '2026-11-23 05:45:15.356426'
    ),
    (
        285,
        '',
        'ccd6cfe2-00f3-4902-98dd-3d81b966ec51',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/a1.png',
        '2026-11-23 05:45:15.362133'
    ),
    (
        286,
        '',
        'ccd6cfe2-00f3-4902-98dd-3d81b966ec51',
        1,
        'http://localhost:3005/uploads/soal-CIFT/12-page/b1.png',
        '2026-11-23 05:45:15.363830'
    ),
    (
        287,
        '',
        'ccd6cfe2-00f3-4902-98dd-3d81b966ec51',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/c1.png',
        '2026-11-23 05:45:15.365512'
    ),
    (
        288,
        '',
        'ccd6cfe2-00f3-4902-98dd-3d81b966ec51',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/d1.png',
        '2026-11-23 05:45:15.367572'
    ),
    (
        289,
        '',
        'ccd6cfe2-00f3-4902-98dd-3d81b966ec51',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/e1.png',
        '2026-11-23 05:45:15.369739'
    ),
    (
        290,
        '',
        'e800826a-f97f-4cc6-b639-b82a896b682f',
        1,
        'http://localhost:3005/uploads/soal-CIFT/12-page/a2.png',
        '2026-11-23 05:45:15.373602'
    ),
    (
        291,
        '',
        'e800826a-f97f-4cc6-b639-b82a896b682f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/b2.png',
        '2026-11-23 05:45:15.375755'
    ),
    (
        292,
        '',
        'e800826a-f97f-4cc6-b639-b82a896b682f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/c2.png',
        '2026-11-23 05:45:15.377670'
    ),
    (
        293,
        '',
        'e800826a-f97f-4cc6-b639-b82a896b682f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/d2.png',
        '2026-11-23 05:45:15.379661'
    ),
    (
        294,
        '',
        'e800826a-f97f-4cc6-b639-b82a896b682f',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/e2.png',
        '2026-11-23 05:45:15.382369'
    ),
    (
        295,
        '',
        'd4f3e21d-1308-4876-b793-483c0c6130ad',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/a3.png',
        '2026-11-23 05:45:15.386169'
    ),
    (
        296,
        '',
        'd4f3e21d-1308-4876-b793-483c0c6130ad',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/b3.png',
        '2026-11-23 05:45:15.388090'
    ),
    (
        297,
        '',
        'd4f3e21d-1308-4876-b793-483c0c6130ad',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/c3.png',
        '2026-11-23 05:45:15.389685'
    ),
    (
        298,
        '',
        'd4f3e21d-1308-4876-b793-483c0c6130ad',
        1,
        'http://localhost:3005/uploads/soal-CIFT/12-page/d3.png',
        '2026-11-23 05:45:15.392239'
    ),
    (
        299,
        '',
        'd4f3e21d-1308-4876-b793-483c0c6130ad',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/e3.png',
        '2026-11-23 05:45:15.394283'
    ),
    (
        300,
        '',
        '12c56494-b1d6-4775-a797-6afe05f7581d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/a4.png',
        '2026-11-23 05:45:15.397988'
    ),
    (
        301,
        '',
        '12c56494-b1d6-4775-a797-6afe05f7581d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/b4.png',
        '2026-11-23 05:45:15.400148'
    ),
    (
        302,
        '',
        '12c56494-b1d6-4775-a797-6afe05f7581d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/c4.png',
        '2026-11-23 05:45:15.402258'
    ),
    (
        303,
        '',
        '12c56494-b1d6-4775-a797-6afe05f7581d',
        1,
        'http://localhost:3005/uploads/soal-CIFT/12-page/d4.png',
        '2026-11-23 05:45:15.405513'
    ),
    (
        304,
        '',
        '12c56494-b1d6-4775-a797-6afe05f7581d',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/e4.png',
        '2026-11-23 05:45:15.408625'
    ),
    (
        305,
        '',
        '46a4d4ca-85d2-4501-9632-2dcd32e28cf7',
        1,
        'http://localhost:3005/uploads/soal-CIFT/12-page/a5.png',
        '2026-11-23 05:45:15.412271'
    ),
    (
        306,
        '',
        '46a4d4ca-85d2-4501-9632-2dcd32e28cf7',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/b5.png',
        '2026-11-23 05:45:15.414129'
    ),
    (
        307,
        '',
        '46a4d4ca-85d2-4501-9632-2dcd32e28cf7',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/c5.png',
        '2026-11-23 05:45:15.416401'
    ),
    (
        308,
        '',
        '46a4d4ca-85d2-4501-9632-2dcd32e28cf7',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/d5.png',
        '2026-11-23 05:45:15.418565'
    ),
    (
        309,
        '',
        '46a4d4ca-85d2-4501-9632-2dcd32e28cf7',
        0,
        'http://localhost:3005/uploads/soal-CIFT/12-page/e5.png',
        '2026-11-23 05:45:15.420632'
    ),
    (
        310,
        '',
        'ff66df32-9660-4ea8-9c8f-e04c5d6dcbaf',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/a1.png',
        '2026-11-23 05:45:15.424361'
    ),
    (
        311,
        '',
        'ff66df32-9660-4ea8-9c8f-e04c5d6dcbaf',
        1,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/b1.png',
        '2026-11-23 05:45:15.426082'
    ),
    (
        312,
        '',
        'ff66df32-9660-4ea8-9c8f-e04c5d6dcbaf',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/c1.png',
        '2026-11-23 05:45:15.428456'
    ),
    (
        313,
        '',
        'ff66df32-9660-4ea8-9c8f-e04c5d6dcbaf',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/d1.png',
        '2026-11-23 05:45:15.430416'
    ),
    (
        314,
        '',
        'ff66df32-9660-4ea8-9c8f-e04c5d6dcbaf',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/e1.png',
        '2026-11-23 05:45:15.432408'
    ),
    (
        315,
        '',
        'c5ae1c5e-3511-4fdd-8916-e3ee8ff68544',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/a2.png',
        '2026-11-23 05:45:15.436534'
    ),
    (
        316,
        '',
        'c5ae1c5e-3511-4fdd-8916-e3ee8ff68544',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/b2.png',
        '2026-11-23 05:45:15.438336'
    ),
    (
        317,
        '',
        'c5ae1c5e-3511-4fdd-8916-e3ee8ff68544',
        1,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/c2.png',
        '2026-11-23 05:45:15.440436'
    ),
    (
        318,
        '',
        'c5ae1c5e-3511-4fdd-8916-e3ee8ff68544',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/d2.png',
        '2026-11-23 05:45:15.442254'
    ),
    (
        319,
        '',
        'c5ae1c5e-3511-4fdd-8916-e3ee8ff68544',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/e2.png',
        '2026-11-23 05:45:15.443985'
    ),
    (
        320,
        '',
        '7c6b7917-64ea-4f40-b157-4df2e1f9fb42',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/a3.png',
        '2026-11-23 05:45:15.447376'
    ),
    (
        321,
        '',
        '7c6b7917-64ea-4f40-b157-4df2e1f9fb42',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/b3.png',
        '2026-11-23 05:45:15.449259'
    ),
    (
        322,
        '',
        '7c6b7917-64ea-4f40-b157-4df2e1f9fb42',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/c3.png',
        '2026-11-23 05:45:15.451434'
    ),
    (
        323,
        '',
        '7c6b7917-64ea-4f40-b157-4df2e1f9fb42',
        1,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/d3.png',
        '2026-11-23 05:45:15.453413'
    ),
    (
        324,
        '',
        '7c6b7917-64ea-4f40-b157-4df2e1f9fb42',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/e3.png',
        '2026-11-23 05:45:15.455236'
    ),
    (
        325,
        '',
        'c74c005e-20f6-4871-8896-fbac1be2ce83',
        1,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/a4.png',
        '2026-11-23 05:45:15.459135'
    ),
    (
        326,
        '',
        'c74c005e-20f6-4871-8896-fbac1be2ce83',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/b4.png',
        '2026-11-23 05:45:15.460882'
    ),
    (
        327,
        '',
        'c74c005e-20f6-4871-8896-fbac1be2ce83',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/c4.png',
        '2026-11-23 05:45:15.462693'
    ),
    (
        328,
        '',
        'c74c005e-20f6-4871-8896-fbac1be2ce83',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/d4.png',
        '2026-11-23 05:45:15.464522'
    ),
    (
        329,
        '',
        'c74c005e-20f6-4871-8896-fbac1be2ce83',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/e4.png',
        '2026-11-23 05:45:15.466354'
    ),
    (
        330,
        '',
        '522bebe4-499c-4b76-8160-b9ace1564314',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/a5.png',
        '2026-11-23 05:45:15.470507'
    ),
    (
        331,
        '',
        '522bebe4-499c-4b76-8160-b9ace1564314',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/b5.png',
        '2026-11-23 05:45:15.472585'
    ),
    (
        332,
        '',
        '522bebe4-499c-4b76-8160-b9ace1564314',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/c5.png',
        '2026-11-23 05:45:15.474690'
    ),
    (
        333,
        '',
        '522bebe4-499c-4b76-8160-b9ace1564314',
        1,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/d5.png',
        '2026-11-23 05:45:15.476617'
    ),
    (
        334,
        '',
        '522bebe4-499c-4b76-8160-b9ace1564314',
        0,
        'http://localhost:3005/uploads/soal-CIFT/Last-page/e5.png',
        '2026-11-23 05:45:15.478682'
    ),
    (
        335,
        'Saya orang optimis',
        '563b2a0c-dcde-4d91-bd60-4a4fab69e7c5',
        1,
        NULL,
        '2026-11-23 05:45:18.744421'
    ),
    (
        336,
        'Saya orang pesimis',
        '563b2a0c-dcde-4d91-bd60-4a4fab69e7c5',
        0,
        NULL,
        '2026-11-23 05:45:18.746170'
    ),
    (
        337,
        'Saya seorang pekerja keras',
        '94d9934d-97f4-4407-a784-47fb663f24b8',
        1,
        NULL,
        '2026-11-23 05:45:18.750903'
    ),
    (
        338,
        'Saya tidak suka uring - uringan',
        '94d9934d-97f4-4407-a784-47fb663f24b8',
        0,
        NULL,
        '2026-11-23 05:45:18.752377'
    ),
    (
        339,
        'Saya suka menghasilkan pekerjaan yang lebih baik daripada orang lain',
        '933c298a-e11a-47ff-bc4a-853658a12fc5',
        1,
        NULL,
        '2026-11-23 05:45:18.755947'
    ),
    (
        340,
        'Saya akan tetap menangani suatu pekerjaan sampai selesai.',
        '933c298a-e11a-47ff-bc4a-853658a12fc5',
        0,
        NULL,
        '2026-11-23 05:45:18.757594'
    ),
    (
        341,
        'Saya suka menunjukan pada orang lain cara melakukan sesuatu',
        '72b63980-712c-47c0-8bfd-e54507274598',
        1,
        NULL,
        '2026-11-23 05:45:18.761698'
    ),
    (
        342,
        'Saya ingin berusaha sebaik mungkin',
        '72b63980-712c-47c0-8bfd-e54507274598',
        0,
        NULL,
        '2026-11-23 05:45:18.763622'
    ),
    (
        343,
        'Saya suka melucu',
        'c897eec9-d711-414d-8c9b-2837af61c945',
        1,
        NULL,
        '2026-11-23 05:45:18.768113'
    ),
    (
        344,
        'Saya senang memberitahu orang lain hal-hal yang harus dikerjakan.',
        'c897eec9-d711-414d-8c9b-2837af61c945',
        0,
        NULL,
        '2026-11-23 05:45:18.769725'
    ),
    (
        345,
        'Saya suka bergabung dengan kelompok',
        'a7535aba-d0f2-4c54-b188-a633d4623745',
        1,
        NULL,
        '2026-11-23 05:45:18.773077'
    ),
    (
        346,
        'Saya senang diperhatikan oleh kelompok',
        'a7535aba-d0f2-4c54-b188-a633d4623745',
        0,
        NULL,
        '2026-11-23 05:45:18.775306'
    ),
    (
        347,
        'Saya suka menjalin hubungan pribadi yang akrab',
        '1bd3d8b5-ea8b-43bc-b12b-253dcfe60328',
        1,
        NULL,
        '2026-11-23 05:45:18.779493'
    ),
    (
        348,
        'Saya suka berteman dengan kelompok',
        '1bd3d8b5-ea8b-43bc-b12b-253dcfe60328',
        0,
        NULL,
        '2026-11-23 05:45:18.781508'
    ),
    (
        349,
        'Saya dapat cepat berubah jika merasa perlu',
        'ad2d446a-3206-4aa8-b8e5-802a828cf3fa',
        1,
        NULL,
        '2026-11-23 05:45:18.785628'
    ),
    (
        350,
        'Saya suka berusaha menjalin hubungan pribadi yang akrab',
        'ad2d446a-3206-4aa8-b8e5-802a828cf3fa',
        0,
        NULL,
        '2026-11-23 05:45:18.787574'
    ),
    (
        351,
        'Saya suka menyerang kembali jika benar-benar disakiti',
        '74097afb-4f98-4acd-b060-ddbcac2bd1ae',
        1,
        NULL,
        '2026-11-23 05:45:18.791774'
    ),
    (
        352,
        'Saya suka melakukan hal-hal yang baru dan berbeda',
        '74097afb-4f98-4acd-b060-ddbcac2bd1ae',
        0,
        NULL,
        '2026-11-23 05:45:18.794100'
    ),
    (
        353,
        'Saya ingin agar atasan saya menyukai saya',
        '235f448d-1205-4431-8f5b-a71b19cf9a36',
        1,
        NULL,
        '2026-11-23 05:45:18.798214'
    ),
    (
        354,
        'Saya suka menegur orang lain jika mereka melakukan kesalahan',
        '235f448d-1205-4431-8f5b-a71b19cf9a36',
        0,
        NULL,
        '2026-11-23 05:45:18.799993'
    ),
    (
        355,
        'Saya ska mengikuti petunjuk-petunjuk yang diberikan pada saya',
        'ada1e233-4706-485e-abd7-223683a42785',
        1,
        NULL,
        '2026-11-23 05:45:18.803481'
    ),
    (
        356,
        'Saya suka menyenangkan orang-orang yang menjadi atasan saya',
        'ada1e233-4706-485e-abd7-223683a42785',
        0,
        NULL,
        '2026-11-23 05:45:18.805367'
    ),
    (
        357,
        'Saya berusaha keras sekali',
        '8f6bd92b-a3b1-4081-8c50-9c04a1fc9fcd',
        1,
        NULL,
        '2026-11-23 05:45:18.810853'
    ),
    (
        358,
        'Saya seorang yang teratur. Saya meletakan segala sesuatu pada tempatnya',
        '8f6bd92b-a3b1-4081-8c50-9c04a1fc9fcd',
        0,
        NULL,
        '2026-11-23 05:45:18.812895'
    ),
    (
        359,
        'Saya dapat membuat orang lain melakukan apa yang saya inginkan',
        '3f5a2ab6-5965-4fa3-8529-e7562a27e480',
        1,
        NULL,
        '2026-11-23 05:45:18.816269'
    ),
    (
        360,
        'Saya tidak mudah marah',
        '3f5a2ab6-5965-4fa3-8529-e7562a27e480',
        0,
        NULL,
        '2026-11-23 05:45:18.817815'
    ),
    (
        361,
        'Saya suka memberitahu kelompok, hal-hal yang harus mereka kerjakan',
        '7d18f8f5-9162-4b1f-bbb1-d0f4d8e58507',
        1,
        NULL,
        '2026-11-23 05:45:18.820835'
    ),
    (
        362,
        'Saya selalu bertahan pada suatu pekerjaan sampai selesai',
        '7d18f8f5-9162-4b1f-bbb1-d0f4d8e58507',
        0,
        NULL,
        '2026-11-23 05:45:18.822317'
    ),
    (
        363,
        'Saya ingin menjadi orang yang penuh gairah dan menarik',
        '142e0317-f69e-499a-bcef-2be5736e6610',
        1,
        NULL,
        '2026-11-23 05:45:18.826984'
    ),
    (
        364,
        'Saya ingin menjadi orang yang sangat berhasil',
        '142e0317-f69e-499a-bcef-2be5736e6610',
        0,
        NULL,
        '2026-11-23 05:45:18.828445'
    ),
    (
        365,
        'Saya ingin menjadi bagian dalam kelompok',
        'ead32ec7-3c47-4621-a8c5-f44d9b1f88ff',
        1,
        NULL,
        '2026-11-23 05:45:18.831715'
    ),
    (
        366,
        'Saya suka membantu orang lain mengambil keputusan',
        'ead32ec7-3c47-4621-a8c5-f44d9b1f88ff',
        0,
        NULL,
        '2026-11-23 05:45:18.833136'
    ),
    (
        367,
        'Saya cemas bila seseorang tidak menyukai saya',
        '727c0c8b-277a-4fb2-81b3-810a6f070552',
        1,
        NULL,
        '2026-11-23 05:45:18.836969'
    ),
    (
        368,
        'Saya ingin agar orang lain memperhatikan saya',
        '727c0c8b-277a-4fb2-81b3-810a6f070552',
        0,
        NULL,
        '2026-11-23 05:45:18.838492'
    ),
    (
        369,
        'Saya suka mencoba hal-hal baru',
        '0df90a3b-4d19-477f-9849-749d6d962ea4',
        1,
        NULL,
        '2026-11-23 05:45:18.841923'
    ),
    (
        370,
        'Saya lebih suka bekerja bersama orang lain daripada sendiri',
        '0df90a3b-4d19-477f-9849-749d6d962ea4',
        0,
        NULL,
        '2026-11-23 05:45:18.843298'
    ),
    (
        371,
        'Kadang-kadang saya menyalahkan orang lain jika ada yang tidak beres',
        'beb7f346-b6fc-4f9a-a6fd-0a91c12a3031',
        1,
        NULL,
        '2026-11-23 05:45:18.846134'
    ),
    (
        372,
        'Saya merasa terganggu jika seseorang tidak menyukai saya',
        'beb7f346-b6fc-4f9a-a6fd-0a91c12a3031',
        0,
        NULL,
        '2026-11-23 05:45:18.847433'
    ),
    (
        373,
        'Saya suka menyenangkan orang yang menjadi atasan saya',
        '88bab42b-dba3-4324-bb7f-489829d510ce',
        1,
        NULL,
        '2026-11-23 05:45:18.850729'
    ),
    (
        374,
        'Saya senang mencoba pekerjaan yang baru dan berbeda',
        '88bab42b-dba3-4324-bb7f-489829d510ce',
        0,
        NULL,
        '2026-11-23 05:45:18.852086'
    ),
    (
        375,
        'Saya menyukai petunjuk-petunjuk terperinci untuk melaksanakan tugas',
        'f61b5ae4-4a28-4db6-bcb0-be76390648c0',
        1,
        NULL,
        '2026-11-23 05:45:18.855119'
    ),
    (
        376,
        'Saya suka memberitahu orang lain apabila mereka menjengkelkan',
        'f61b5ae4-4a28-4db6-bcb0-be76390648c0',
        0,
        NULL,
        '2026-11-23 05:45:18.856780'
    ),
    (
        377,
        'Saya selalu berusaha keras',
        'd8223d40-2349-43c1-b42c-6c9af85c3f12',
        1,
        NULL,
        '2026-11-23 05:45:18.862591'
    ),
    (
        378,
        'Saya selalu melaksanakan setiap langkah dengan sangat hati-hati',
        'd8223d40-2349-43c1-b42c-6c9af85c3f12',
        0,
        NULL,
        '2026-11-23 05:45:18.864288'
    ),
    (
        379,
        'Saya seorang pemimpin yang baik',
        '29d99ccd-e388-4890-9b72-7ad49b7087b0',
        1,
        NULL,
        '2026-11-23 05:45:18.867837'
    ),
    (
        380,
        'Saya menata pekerjaan dengan baik',
        '29d99ccd-e388-4890-9b72-7ad49b7087b0',
        0,
        NULL,
        '2026-11-23 05:45:18.870137'
    ),
    (
        381,
        'Saya mudah marah',
        'ea60749c-b1a9-4ecd-b61c-e5007eb42b5a',
        1,
        NULL,
        '2026-11-23 05:45:18.873866'
    ),
    (
        382,
        'Saya lambat dalam membuat keputusan',
        'ea60749c-b1a9-4ecd-b61c-e5007eb42b5a',
        0,
        NULL,
        '2026-11-23 05:45:18.875766'
    ),
    (
        383,
        'Saya suka mengerjakan beberapa tugas pada saat yang bersamaan',
        'd1675b7f-ac7c-43ee-b5fb-0f3d10d0b0df',
        1,
        NULL,
        '2026-11-23 05:45:18.879990'
    ),
    (
        384,
        'Bila berada dalam satu kelompok, saya suka berdiam diri',
        'd1675b7f-ac7c-43ee-b5fb-0f3d10d0b0df',
        0,
        NULL,
        '2026-11-23 05:45:18.881883'
    ),
    (
        385,
        'Saya senang sekali bila diundang',
        '82f8053a-4b87-402f-94e2-20caa4ff818e',
        1,
        NULL,
        '2026-11-23 05:45:18.887553'
    ),
    (
        386,
        'Saya ingin melakukan sesuatu lebih baik dari orang lain',
        '82f8053a-4b87-402f-94e2-20caa4ff818e',
        0,
        NULL,
        '2026-11-23 05:45:18.889220'
    ),
    (
        387,
        'Saya suka menjalin hubungan pribadi yang akrab',
        'bfcc2c14-1271-49c5-9ae4-65c15d52b935',
        1,
        NULL,
        '2026-11-23 05:45:18.892416'
    ),
    (
        388,
        'Saya suka memberikan nasehat pada orang lain',
        'bfcc2c14-1271-49c5-9ae4-65c15d52b935',
        0,
        NULL,
        '2026-11-23 05:45:18.893951'
    ),
    (
        389,
        'Saya suka melakukan hal-hal baru dan berbeda',
        'b65689af-c1d6-460c-b840-45a3b25444b1',
        1,
        NULL,
        '2026-11-23 05:45:18.897495'
    ),
    (
        390,
        'Saya suka menceritakan bagaimana saya berhasil dalam melakukan sesuatu',
        'b65689af-c1d6-460c-b840-45a3b25444b1',
        0,
        NULL,
        '2026-11-23 05:45:18.898976'
    ),
    (
        391,
        'Apabila pendapat saya benar, saya suka mempertahankannya',
        '7eb25461-bdce-4db0-ba44-262663a6f1c0',
        1,
        NULL,
        '2026-11-23 05:45:18.903387'
    ),
    (
        392,
        'Saya ingin menjadi bagian dalam kelompok',
        '7eb25461-bdce-4db0-ba44-262663a6f1c0',
        0,
        NULL,
        '2026-11-23 05:45:18.905349'
    ),
    (
        393,
        'Saya tidak mau berbeda dari orang lain',
        '7d46b07d-a0b2-4165-9f88-fe94355ef602',
        1,
        NULL,
        '2026-11-23 05:45:18.908733'
    ),
    (
        394,
        'Saya berusaha akrab dengan orang lain',
        '7d46b07d-a0b2-4165-9f88-fe94355ef602',
        0,
        NULL,
        '2026-11-23 05:45:18.910201'
    ),
    (
        395,
        'Saya senang diberitahu bagaimana melakukan suatu pekerjaan',
        '5fc515d6-ca67-47b5-8830-c0ee7a453f4e',
        1,
        NULL,
        '2026-11-23 05:45:18.913244'
    ),
    (
        396,
        'Saya mudah bosan',
        '5fc515d6-ca67-47b5-8830-c0ee7a453f4e',
        0,
        NULL,
        '2026-11-23 05:45:18.915003'
    ),
    (
        397,
        'Saya bekerja keras',
        '3a638fbb-46b7-4f4d-b911-06a7f18dd894',
        1,
        NULL,
        '2026-11-23 05:45:18.919380'
    ),
    (
        398,
        'Saya banyak berpikir dan membuat rencana',
        '3a638fbb-46b7-4f4d-b911-06a7f18dd894',
        0,
        NULL,
        '2026-11-23 05:45:18.921015'
    ),
    (
        399,
        'Saya memimpin kelompok',
        '59f60d59-88f7-4038-af52-7e946824ea78',
        1,
        NULL,
        '2026-11-23 05:45:18.924425'
    ),
    (
        400,
        'Detail(hal-hal kecil) menarik buat saya',
        '59f60d59-88f7-4038-af52-7e946824ea78',
        0,
        NULL,
        '2026-11-23 05:45:18.925917'
    ),
    (
        401,
        'Saya membuat keputusan dengan mudah dan cepat',
        'bfacacf5-2bf6-43c9-a5c0-714583acfa11',
        1,
        NULL,
        '2026-11-23 05:45:18.928824'
    ),
    (
        402,
        'Saya menyimpan barang-barang dengan rapih dan teratur',
        'bfacacf5-2bf6-43c9-a5c0-714583acfa11',
        0,
        NULL,
        '2026-11-23 05:45:18.930215'
    ),
    (
        403,
        'Saya membuat keputusan dengan mudah dan cepat',
        'c11177b6-6594-4b5f-bb64-633411bb8fcf',
        1,
        NULL,
        '2026-11-23 05:45:18.933360'
    ),
    (
        404,
        'Saya jarang marah dan sedih',
        'c11177b6-6594-4b5f-bb64-633411bb8fcf',
        0,
        NULL,
        '2026-11-23 05:45:18.935145'
    ),
    (
        405,
        'Saya ingin menjadi bagian dalam kelompok',
        '1b1b925f-f1fe-4a9c-8781-bcf1e2fae6b0',
        1,
        NULL,
        '2026-11-23 05:45:18.938378'
    ),
    (
        406,
        'Saya ingin melakukan hanya satu pekerjaan dalam satu waktu',
        '1b1b925f-f1fe-4a9c-8781-bcf1e2fae6b0',
        0,
        NULL,
        '2026-11-23 05:45:18.939867'
    ),
    (
        407,
        'Saya berusaha berteman secara akrab',
        '8bf8baa0-90f8-4821-88d1-87f0147708c6',
        1,
        NULL,
        '2026-11-23 05:45:18.942816'
    ),
    (
        408,
        'Saya berusaha sangat keras untuk menjadi yang terbaik',
        '8bf8baa0-90f8-4821-88d1-87f0147708c6',
        0,
        NULL,
        '2026-11-23 05:45:18.944195'
    ),
    (
        409,
        'Saya suka gaya terbaru dalam hal pakaian dan mobil',
        '5717b6ca-5c21-4b6f-bb6b-4a716caf49af',
        1,
        NULL,
        '2026-11-23 05:45:18.947074'
    ),
    (
        410,
        'Saya suka bertanggung jawab atas orang lain',
        '5717b6ca-5c21-4b6f-bb6b-4a716caf49af',
        0,
        NULL,
        '2026-11-23 05:45:18.948373'
    ),
    (
        411,
        'Saya senang berdebat',
        '06a1555e-71a7-4b4b-adf1-2d105db83fe1',
        1,
        NULL,
        '2026-11-23 05:45:18.951811'
    ),
    (
        412,
        'Saya senang mendapat perhatian',
        '06a1555e-71a7-4b4b-adf1-2d105db83fe1',
        0,
        NULL,
        '2026-11-23 05:45:18.954543'
    ),
    (
        413,
        'Saya suka menyenangkan orang yang menjadi atasan saya',
        'b12f2277-9bc5-45e3-89b3-881542bdeacc',
        1,
        NULL,
        '2026-11-23 05:45:18.957400'
    ),
    (
        414,
        'Saya tertarik untuk menjadi bagian dalam kelompok',
        'b12f2277-9bc5-45e3-89b3-881542bdeacc',
        0,
        NULL,
        '2026-11-23 05:45:18.959080'
    ),
    (
        415,
        'Saya suka mengikuti peraturan dengan hati-hati',
        '513dfef3-2f93-4cf7-8da3-142568755457',
        1,
        NULL,
        '2026-11-23 05:45:18.962154'
    ),
    (
        416,
        'Saya suka orang lain mengenal saya dengan baik',
        '513dfef3-2f93-4cf7-8da3-142568755457',
        0,
        NULL,
        '2026-11-23 05:45:18.963504'
    ),
    (
        417,
        'Saya berusaha keras sekali',
        '75881d62-080d-433a-b6c5-9f3e02915481',
        1,
        NULL,
        '2026-11-23 05:45:18.967751'
    ),
    (
        418,
        'Saya sangat marah',
        '75881d62-080d-433a-b6c5-9f3e02915481',
        0,
        NULL,
        '2026-11-23 05:45:18.969176'
    ),
    (
        419,
        'Orang lain berpendapat bahwa saya pemimpin yang baik',
        '3582e4c9-9a1d-493d-8171-544eaae9ba34',
        1,
        NULL,
        '2026-11-23 05:45:18.972134'
    ),
    (
        420,
        'Saya berpikir hati-hati dan lama',
        '3582e4c9-9a1d-493d-8171-544eaae9ba34',
        0,
        NULL,
        '2026-11-23 05:45:18.973768'
    ),
    (
        421,
        'Saya sering memanfaatkan kesempatan',
        '4951167e-0afe-4b54-8cd5-625549ac3a84',
        1,
        NULL,
        '2026-11-23 05:45:18.977150'
    ),
    (
        422,
        'Saya suka cerewet mengenai hal-hal yang kecil',
        '4951167e-0afe-4b54-8cd5-625549ac3a84',
        0,
        NULL,
        '2026-11-23 05:45:18.978952'
    ),
    (
        423,
        'Orang lain berpendapat bahwa saya bekerja cepat',
        'c2dd1cdf-b569-4ff1-b3d4-1ccfbc3e880c',
        1,
        NULL,
        '2026-11-23 05:45:18.982242'
    ),
    (
        424,
        'Orang lain berpendapat bahwa saya menyimpan segala sesuatu secara teratur dan rapi',
        'c2dd1cdf-b569-4ff1-b3d4-1ccfbc3e880c',
        0,
        NULL,
        '2026-11-23 05:45:18.984021'
    ),
    (
        425,
        'Saya meenyukai permainan dan olah raga',
        'c112e0a6-c485-45fd-8b11-4525980c29f9',
        1,
        NULL,
        '2026-11-23 05:45:18.987189'
    ),
    (
        426,
        'Saya sangat menyenangkan',
        'c112e0a6-c485-45fd-8b11-4525980c29f9',
        0,
        NULL,
        '2026-11-23 05:45:18.988840'
    ),
    (
        427,
        'Saya senang bila orang lain bersikap akrab dan ramah',
        '74ed51b2-a899-4d79-80dd-b931ee1f24f5',
        1,
        NULL,
        '2026-11-23 05:45:18.992188'
    ),
    (
        428,
        'Saya selalu berusaha menyelesaikan yang telah saya mulai',
        '74ed51b2-a899-4d79-80dd-b931ee1f24f5',
        0,
        NULL,
        '2026-11-23 05:45:18.993885'
    ),
    (
        429,
        'Saya suka bereksperimen dan mencoba hal-hal baru',
        'e626eaab-3d23-41ed-8a86-d7ce6fe1e8c9',
        1,
        NULL,
        '2026-11-23 05:45:18.996918'
    ),
    (
        430,
        'saya suka melaksanakan pekerjaan sulit dengan baik',
        'e626eaab-3d23-41ed-8a86-d7ce6fe1e8c9',
        0,
        NULL,
        '2026-11-23 05:45:18.998537'
    ),
    (
        431,
        'Saya suka diperlakukan secara adil',
        'e0ca73a9-d357-4781-ad9e-c304e03cd288',
        1,
        NULL,
        '2026-11-23 05:45:19.001868'
    ),
    (
        432,
        'Saya suka memberitahu orang lain cara mengerjakan sesuatu',
        'e0ca73a9-d357-4781-ad9e-c304e03cd288',
        0,
        NULL,
        '2026-11-23 05:45:19.003368'
    ),
    (
        433,
        'Saya melakukan hal-hal yang diharapkan dari saya',
        '763b33ae-a907-4e2d-bac7-11ab9a60c5bf',
        1,
        NULL,
        '2026-11-23 05:45:19.006380'
    ),
    (
        434,
        'Saya suka mendapat peratian',
        '763b33ae-a907-4e2d-bac7-11ab9a60c5bf',
        0,
        NULL,
        '2026-11-23 05:45:19.007827'
    ),
    (
        435,
        'Saya suka petunjuk-petunjuk terperinci untuk melaksanakan sautu tugas',
        'c0f06765-77bb-4d51-98b4-164816116839',
        1,
        NULL,
        '2026-11-23 05:45:19.010643'
    ),
    (
        436,
        'Sayang senang berada bersama orang lain',
        'c0f06765-77bb-4d51-98b4-164816116839',
        0,
        NULL,
        '2026-11-23 05:45:19.012064'
    ),
    (
        437,
        'Saya selalu berusaha melakukan pekerjaan secara sempurna',
        'af1b4d67-9a7d-4372-9ec4-d503663a017c',
        1,
        NULL,
        '2026-11-23 05:45:19.019261'
    ),
    (
        438,
        'Orang mengatakan bahwa saya hampir tidak pernah lelah',
        'af1b4d67-9a7d-4372-9ec4-d503663a017c',
        0,
        NULL,
        '2026-11-23 05:45:19.021496'
    ),
    (
        439,
        'Saya tipe seorang pemimpin',
        '0e4e3bd6-731b-412f-a80c-8ee85418494e',
        1,
        NULL,
        '2026-11-23 05:45:19.024522'
    ),
    (
        440,
        'Saya mudah berteman',
        '0e4e3bd6-731b-412f-a80c-8ee85418494e',
        0,
        NULL,
        '2026-11-23 05:45:19.026382'
    ),
    (
        441,
        'Saya memanfaatkan kesempatan',
        '2a4890fa-d45f-4fd2-82cd-0dbeca1f5646',
        1,
        NULL,
        '2026-11-23 05:45:19.029881'
    ),
    (
        442,
        'Saya banyak sekali berpikir',
        '2a4890fa-d45f-4fd2-82cd-0dbeca1f5646',
        0,
        NULL,
        '2026-11-23 05:45:19.031327'
    ),
    (
        443,
        'Saya bekerja dengan tempo yang cepat dan mantap',
        '32d120b6-1280-44bf-9f56-06fff27a5786',
        1,
        NULL,
        '2026-11-23 05:45:19.034677'
    ),
    (
        444,
        'Saya senang menangani pekerjaan detail',
        '32d120b6-1280-44bf-9f56-06fff27a5786',
        0,
        NULL,
        '2026-11-23 05:45:19.036534'
    ),
    (
        445,
        'Saya memiliki banyak tenaga untuk permainan dan olah raga',
        '42b971eb-079a-4515-af52-b0e86d6088d8',
        1,
        NULL,
        '2026-11-23 05:45:19.040647'
    ),
    (
        446,
        'Saya menyimpan segala sesuatu secara rapi dan teratur',
        '42b971eb-079a-4515-af52-b0e86d6088d8',
        0,
        NULL,
        '2026-11-23 05:45:19.042425'
    ),
    (
        447,
        'Saya bergaul dengan semua orang',
        '1d590dc3-4605-48f0-b588-eff7fae87800',
        1,
        NULL,
        '2026-11-23 05:45:19.046225'
    ),
    (
        448,
        'Saya berwatak tenang',
        '1d590dc3-4605-48f0-b588-eff7fae87800',
        0,
        NULL,
        '2026-11-23 05:45:19.048115'
    ),
    (
        449,
        'saya ingin bertemu orang-orang baru dan melakukan hal-hal baru',
        'c333d6d6-e6cb-4195-a194-bcc73311c80e',
        1,
        NULL,
        '2026-11-23 05:45:19.052114'
    ),
    (
        450,
        'Saya selalu ingin  menyelesaikan pekerjaan yang telah saya mulai',
        'c333d6d6-e6cb-4195-a194-bcc73311c80e',
        0,
        NULL,
        '2026-11-23 05:45:19.054294'
    ),
    (
        451,
        'Saya biasanya suka mempertahankan keyakinan saya',
        '484c46fe-f25c-4a18-828b-89ca2c324b54',
        1,
        NULL,
        '2026-11-23 05:45:19.058463'
    ),
    (
        452,
        'Saya biasanya suka bekerja keras',
        '484c46fe-f25c-4a18-828b-89ca2c324b54',
        0,
        NULL,
        '2026-11-23 05:45:19.060397'
    ),
    (
        453,
        'Saya menyukai saran-saran dari orang-orang yang saya kagumi',
        'fb673f68-c23e-467c-b05b-83be4d56a18b',
        1,
        NULL,
        '2026-11-23 05:45:19.064100'
    ),
    (
        454,
        'Saya suka bertanggung jawab terhadap orang lain',
        'fb673f68-c23e-467c-b05b-83be4d56a18b',
        0,
        NULL,
        '2026-11-23 05:45:19.065938'
    ),
    (
        455,
        'Saya membiarkan orang lain mempengaruhi diri saya secara kuat',
        '592d5a27-948d-4743-919f-983644e13197',
        1,
        NULL,
        '2026-11-23 05:45:19.069562'
    ),
    (
        456,
        'Saya suka mendapat banyak perhatian',
        '592d5a27-948d-4743-919f-983644e13197',
        0,
        NULL,
        '2026-11-23 05:45:19.071303'
    ),
    (
        457,
        'Saya biasanya bekerja keras sekali',
        'c00fec93-3a4c-46fa-b3e3-7456dd8218cb',
        1,
        NULL,
        '2026-11-23 05:45:19.077488'
    ),
    (
        458,
        'Saya biasanya bekerja cepat',
        'c00fec93-3a4c-46fa-b3e3-7456dd8218cb',
        0,
        NULL,
        '2026-11-23 05:45:19.079108'
    ),
    (
        459,
        'Apabila saya berbicara, kelompok menyimak',
        'db2baa5b-1080-4858-915c-5119ddcccb87',
        1,
        NULL,
        '2026-11-23 05:45:19.083189'
    ),
    (
        460,
        'Saya terampil menggunakan peralatan',
        'db2baa5b-1080-4858-915c-5119ddcccb87',
        0,
        NULL,
        '2026-11-23 05:45:19.085303'
    ),
    (
        461,
        'Saya lambat dalam berteman',
        '3d53a3f9-7ed1-4abe-9191-f9b4d967f1d2',
        1,
        NULL,
        '2026-11-23 05:45:19.089490'
    ),
    (
        462,
        'Saya lambat dalam mengambil keputusan',
        '3d53a3f9-7ed1-4abe-9191-f9b4d967f1d2',
        0,
        NULL,
        '2026-11-23 05:45:19.091312'
    ),
    (
        463,
        'Saya biasanya makan dengan cepat',
        '4fd64459-afd1-48f6-a3cc-103303d30fb2',
        1,
        NULL,
        '2026-11-23 05:45:19.095082'
    ),
    (
        464,
        'Saya senang membaca',
        '4fd64459-afd1-48f6-a3cc-103303d30fb2',
        0,
        NULL,
        '2026-11-23 05:45:19.096961'
    ),
    (
        465,
        'Saya menyukai pekerjaan yang membuat saya banyak bergerak',
        '2bb031e1-f5e6-49fa-8545-fd7556f3d2eb',
        1,
        NULL,
        '2026-11-23 05:45:19.101003'
    ),
    (
        466,
        'Saya menyukai pekerjaan yang harus saya kerjakan secara hati-hati',
        '2bb031e1-f5e6-49fa-8545-fd7556f3d2eb',
        0,
        NULL,
        '2026-11-23 05:45:19.103291'
    ),
    (
        467,
        'Saya berteman dengan sebanyak mungkin orang',
        '828f255f-f1f3-46ed-869c-0b3e2f6bad4a',
        1,
        NULL,
        '2026-11-23 05:45:19.107563'
    ),
    (
        468,
        'Saya dapat menemukan  sesuatu yang telah saya sisihkan',
        '828f255f-f1f3-46ed-869c-0b3e2f6bad4a',
        0,
        NULL,
        '2026-11-23 05:45:19.109485'
    ),
    (
        469,
        'Saya merencana jauh di muka',
        '0ffd1a67-22a3-422a-b496-612e92df425f',
        1,
        NULL,
        '2026-11-23 05:45:19.113270'
    ),
    (
        470,
        'Saya selalu menyenangkan',
        '0ffd1a67-22a3-422a-b496-612e92df425f',
        0,
        NULL,
        '2026-11-23 05:45:19.115051'
    ),
    (
        471,
        'Saya sangat bangga akan nama baik saya',
        'f0d3c3cd-6183-4fb8-a444-ea4586476a47',
        1,
        NULL,
        '2026-11-23 05:45:19.119150'
    ),
    (
        472,
        'Saya tetap menangani suatu permasalahan sampai terpecahkan',
        'f0d3c3cd-6183-4fb8-a444-ea4586476a47',
        0,
        NULL,
        '2026-11-23 05:45:19.121349'
    ),
    (
        473,
        'Saya suka  menyenangkan orang-orang yang saya kagumi',
        '9b87b353-6258-407b-8ec5-90084232c0d2',
        1,
        NULL,
        '2026-11-23 05:45:19.125231'
    ),
    (
        474,
        'Saya ingin berhasil',
        '9b87b353-6258-407b-8ec5-90084232c0d2',
        0,
        NULL,
        '2026-11-23 05:45:19.127217'
    ),
    (
        475,
        'Saya suka orang-orang lain membuat keputusan-keputusan untuk kelompok',
        '25fc99c1-aae1-41ca-b1be-284bb0d42acd',
        1,
        NULL,
        '2026-11-23 05:45:19.131133'
    ),
    (
        476,
        'Saya suka membuat keputusan-keputusan untuk kelompok',
        '25fc99c1-aae1-41ca-b1be-284bb0d42acd',
        0,
        NULL,
        '2026-11-23 05:45:19.133292'
    ),
    (
        477,
        'Saya selalu berusaha sangat keras',
        '71b7207f-9228-498c-8ccf-b4311643138f',
        1,
        NULL,
        '2026-11-23 05:45:19.138762'
    ),
    (
        478,
        'Saya membuat keputusan secara mudah dan cepat',
        '71b7207f-9228-498c-8ccf-b4311643138f',
        0,
        NULL,
        '2026-11-23 05:45:19.140530'
    ),
    (
        479,
        'Kelompok biasanya melaksanakan keinginan saya',
        '04a6f079-a7d6-474d-b9bc-33089f7893b1',
        1,
        NULL,
        '2026-11-23 05:45:19.144265'
    ),
    (
        480,
        'Saya biasa tergesa-gesa',
        '04a6f079-a7d6-474d-b9bc-33089f7893b1',
        0,
        NULL,
        '2026-11-23 05:45:19.146258'
    ),
    (
        481,
        'Saya sering merasa lelah',
        'b9463316-22a8-4620-ae7f-9e27c68d8001',
        1,
        NULL,
        '2026-11-23 05:45:19.149909'
    ),
    (
        482,
        'Saya lambat dalam membuat keputusan',
        'b9463316-22a8-4620-ae7f-9e27c68d8001',
        0,
        NULL,
        '2026-11-23 05:45:19.151677'
    ),
    (
        483,
        'saya bekerja cepat',
        '3765a31c-61bf-4643-a197-5d1d4f9f2289',
        1,
        NULL,
        '2026-11-23 05:45:19.155251'
    ),
    (
        484,
        'Saya mudah berteman',
        '3765a31c-61bf-4643-a197-5d1d4f9f2289',
        0,
        NULL,
        '2026-11-23 05:45:19.157000'
    ),
    (
        485,
        'Saya biasanya bersemangat atau bergairah',
        '69b6ec45-fda7-4930-a67b-c3734866a70a',
        1,
        NULL,
        '2026-11-23 05:45:19.160987'
    ),
    (
        486,
        'Saya menggunakan banyak waktu untuk berpikir',
        '69b6ec45-fda7-4930-a67b-c3734866a70a',
        0,
        NULL,
        '2026-11-23 05:45:19.162971'
    ),
    (
        487,
        'Saya sangat ramah terhadap orang lain',
        '63ade0c1-0b70-4bf3-a109-75c93b4a1692',
        1,
        NULL,
        '2026-11-23 05:45:19.168262'
    ),
    (
        488,
        'Saya menyukai pekerjaan yang menuntut ketelitian',
        '63ade0c1-0b70-4bf3-a109-75c93b4a1692',
        0,
        NULL,
        '2026-11-23 05:45:19.169947'
    ),
    (
        489,
        'Saya banyak berpikir dan merencana',
        '6741a325-e571-47bf-959d-32ca4423ca78',
        1,
        NULL,
        '2026-11-23 05:45:19.173438'
    ),
    (
        490,
        'Saya menyimpan segala sesuatu pada tempatnya',
        '6741a325-e571-47bf-959d-32ca4423ca78',
        0,
        NULL,
        '2026-11-23 05:45:19.175239'
    ),
    (
        491,
        'Saya menyukai pekerjaan yang menuntut hal-hal yang memadai',
        '16d926ff-34f1-49e0-9603-b0f0e3df3a82',
        1,
        NULL,
        '2026-11-23 05:45:19.179011'
    ),
    (
        492,
        'Saya tidak cepat marah',
        '16d926ff-34f1-49e0-9603-b0f0e3df3a82',
        0,
        NULL,
        '2026-11-23 05:45:19.180994'
    ),
    (
        493,
        'Saya suka mengikuti orang-orang yang saya kagumi',
        '358d5603-dbba-4ec4-9cff-3951b7fb65f6',
        1,
        NULL,
        '2026-11-23 05:45:19.186365'
    ),
    (
        494,
        'Saya selalu menyelesaikan pekerjaan yang telah saya mulai',
        '358d5603-dbba-4ec4-9cff-3951b7fb65f6',
        0,
        NULL,
        '2026-11-23 05:45:19.188323'
    ),
    (
        495,
        'Saya menyukai petunjuk-petunjuk yang jelas',
        'b9337bba-b66c-41ee-8860-cd37186b4432',
        1,
        NULL,
        '2026-11-23 05:45:19.192271'
    ),
    (
        496,
        'Saya suka bekerja keras',
        'b9337bba-b66c-41ee-8860-cd37186b4432',
        0,
        NULL,
        '2026-11-23 05:45:19.194232'
    ),
    (
        497,
        'Saya mengejar hal-hal yang menjadi keinginan saya',
        '3878f900-1172-4965-adcf-4323063aa0c8',
        1,
        NULL,
        '2026-11-23 05:45:19.200509'
    ),
    (
        498,
        'Saya seorang pemimpin yang baik',
        '3878f900-1172-4965-adcf-4323063aa0c8',
        0,
        NULL,
        '2026-11-23 05:45:19.202392'
    ),
    (
        499,
        'Saya membuat orang lain bekerja keras',
        'c3644c75-faa1-4ade-8403-fc1b592584ae',
        1,
        NULL,
        '2026-11-23 05:45:19.206440'
    ),
    (
        500,
        'Saya suka bersenang-senang',
        'c3644c75-faa1-4ade-8403-fc1b592584ae',
        0,
        NULL,
        '2026-11-23 05:45:19.208381'
    ),
    (
        501,
        'Saya membuat keputusan dengan cepat',
        '5b15f547-4b75-4720-b6ad-56e221d92899',
        1,
        NULL,
        '2026-11-23 05:45:19.212294'
    ),
    (
        502,
        'Saya berbicara cepat',
        '5b15f547-4b75-4720-b6ad-56e221d92899',
        0,
        NULL,
        '2026-11-23 05:45:19.214257'
    ),
    (
        503,
        'Saya biasanya bekerja secara tergesa-gesa',
        '70a20647-3260-4322-b577-a8c58842cb56',
        1,
        NULL,
        '2026-11-23 05:45:19.218219'
    ),
    (
        504,
        'Saya berolahraga secara teratur',
        '70a20647-3260-4322-b577-a8c58842cb56',
        0,
        NULL,
        '2026-11-23 05:45:19.220049'
    ),
    (
        505,
        'Saya tidak suka betemu orang-orang lain',
        '9028df07-6147-4b36-b7fc-356d4521e122',
        1,
        NULL,
        '2026-11-23 05:45:19.224129'
    ),
    (
        506,
        'Saya cepat lelah',
        '9028df07-6147-4b36-b7fc-356d4521e122',
        0,
        NULL,
        '2026-11-23 05:45:19.226062'
    ),
    (
        507,
        'Saya berteman dengan banyak orang sekali',
        'bcbe46c6-a2cc-40e7-aedf-aa9800a9d38d',
        1,
        NULL,
        '2026-11-23 05:45:19.230184'
    ),
    (
        508,
        'Saya menggunakan banyak waktu untuk berpikir',
        'bcbe46c6-a2cc-40e7-aedf-aa9800a9d38d',
        0,
        NULL,
        '2026-11-23 05:45:19.232331'
    ),
    (
        509,
        'Saya suka bekerja dengan teori',
        'cffa48c0-8d58-44ed-9be7-968b2c6afe5c',
        1,
        NULL,
        '2026-11-23 05:45:19.236522'
    ),
    (
        510,
        'Saya suka melaksanakan pekerjaan detail',
        'cffa48c0-8d58-44ed-9be7-968b2c6afe5c',
        0,
        NULL,
        '2026-11-23 05:45:19.238295'
    ),
    (
        511,
        'Saya suka melaksanakan pekerjaan detail',
        '6ceb7caa-d7d2-4e93-9cc9-09b8481a91bc',
        1,
        NULL,
        '2026-11-23 05:45:19.242356'
    ),
    (
        512,
        'Saya suka mengatur pekerjaan saya',
        '6ceb7caa-d7d2-4e93-9cc9-09b8481a91bc',
        0,
        NULL,
        '2026-11-23 05:45:19.244406'
    ),
    (
        513,
        'Saya meletakan segala sesuatu pada tempatnya',
        '83187ee1-9323-4b5f-ac91-b606b9e4e36f',
        1,
        NULL,
        '2026-11-23 05:45:19.248362'
    ),
    (
        514,
        'Saya selalu menyenangkan',
        '83187ee1-9323-4b5f-ac91-b606b9e4e36f',
        0,
        NULL,
        '2026-11-23 05:45:19.250098'
    ),
    (
        515,
        'Saya senang diberitahu hal-hal yang harus saya kerjakan',
        '3fb5d2aa-3793-450a-b2bc-3e3889e14960',
        1,
        NULL,
        '2026-11-23 05:45:19.253743'
    ),
    (
        516,
        'Saya harus menyelesaikan apa yang telah saya mulai',
        '3fb5d2aa-3793-450a-b2bc-3e3889e14960',
        0,
        NULL,
        '2026-11-23 05:45:19.255527'
    );

-- -----------------------------------------------------