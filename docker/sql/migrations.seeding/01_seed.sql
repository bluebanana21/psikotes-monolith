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
    )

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
    ),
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
        created_at,
    )
SELECT V.id, V.choiceText, V.questionId, V.status, V.imagePath, V.created_at
FROM (
        VALUES (
                1, '', 'ef24bbf3-de04-422f-9396-bbbe692bebde', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/o1.png', '2026-11-19 03:49:42.304981'
            ), (
                2, '', 'ef24bbf3-de04-422f-9396-bbbe692bebde', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/o2.png', '2026-11-19 03:49:42.306624'
            ), (
                3, '', 'ef24bbf3-de04-422f-9396-bbbe692bebde', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/o3.png', '2026-11-19 03:49:42.308089'
            ), (
                4, '', 'ef24bbf3-de04-422f-9396-bbbe692bebde', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/o4.png', '2026-11-19 03:49:42.310677'
            ), (
                5, '', 'ef24bbf3-de04-422f-9396-bbbe692bebde', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/o5.png', '2026-11-19 03:49:42.312084'
            ), (
                6, '', '9d561d4e-78c1-4c28-89b6-404722a4c324', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/a1.png', '2026-11-19 03:49:42.314928'
            ), (
                7, '', '9d561d4e-78c1-4c28-89b6-404722a4c324', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/b1.png', '2026-11-19 03:49:42.316400'
            ), (
                8, '', '9d561d4e-78c1-4c28-89b6-404722a4c324', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/c1.png', '2026-11-19 03:49:42.317723'
            ), (
                9, '', '9d561d4e-78c1-4c28-89b6-404722a4c324', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/d1.png', '2026-11-19 03:49:42.319115'
            ), (
                10, '', '9d561d4e-78c1-4c28-89b6-404722a4c324', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/e1.png', '2026-11-19 03:49:42.320674'
            ), (
                11, '', '1181f7d3-92b4-4145-bafb-352452223673', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/a2.png', '2026-11-19 03:49:42.323703'
            ), (
                12, '', '1181f7d3-92b4-4145-bafb-352452223673', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/b2.png', '2026-11-19 03:49:42.325021'
            ), (
                13, '', '1181f7d3-92b4-4145-bafb-352452223673', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/c2.png', '2026-11-19 03:49:42.326369'
            ), (
                14, '', '1181f7d3-92b4-4145-bafb-352452223673', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/d2.png', '2026-11-19 03:49:42.327723'
            ), (
                15, '', '1181f7d3-92b4-4145-bafb-352452223673', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/e2.png', '2026-11-19 03:49:42.328961'
            ), (
                16, '', '26292587-b4a9-433c-8be4-e3281ad34bb9', 0, 'http://localhost:3005/uploads/soal-CIFT/2/a1.png', '2026-11-19 03:49:42.333964'
            ), (
                17, '', '26292587-b4a9-433c-8be4-e3281ad34bb9', 1, 'http://localhost:3005/uploads/soal-CIFT/2/b1.png', '2026-11-19 03:49:42.335330'
            ), (
                18, '', '26292587-b4a9-433c-8be4-e3281ad34bb9', 0, 'http://localhost:3005/uploads/soal-CIFT/2/c1.png', '2026-11-19 03:49:42.336669'
            ), (
                19, '', '26292587-b4a9-433c-8be4-e3281ad34bb9', 0, 'http://localhost:3005/uploads/soal-CIFT/2/d1.png', '2026-11-19 03:49:42.337994'
            ), (
                20, '', '26292587-b4a9-433c-8be4-e3281ad34bb9', 0, 'http://localhost:3005/uploads/soal-CIFT/2/e1.png', '2026-11-19 03:49:42.339369'
            ), (
                21, '', '26292587-b4a9-433c-8be4-e3281ad34bb9', 0, 'http://localhost:3005/uploads/soal-CIFT/2/a1.png', '2026-11-19 03:49:42.340839'
            ), (
                22, '', '90f72a07-0fa6-4218-8a65-4cdc828af6d3', 0, 'http://localhost:3005/uploads/soal-CIFT/2/a2.png', '2026-11-19 03:49:42.343745'
            ), (
                23, '', '90f72a07-0fa6-4218-8a65-4cdc828af6d3', 0, 'http://localhost:3005/uploads/soal-CIFT/2/b2.png', '2026-11-19 03:49:42.345979'
            ), (
                24, '', '90f72a07-0fa6-4218-8a65-4cdc828af6d3', 1, 'http://localhost:3005/uploads/soal-CIFT/2/c2.png', '2026-11-19 03:49:42.347380'
            ), (
                25, '', '90f72a07-0fa6-4218-8a65-4cdc828af6d3', 0, 'http://localhost:3005/uploads/soal-CIFT/2/d2.png', '2026-11-19 03:49:42.348722'
            ), (
                26, '', '90f72a07-0fa6-4218-8a65-4cdc828af6d3', 0, 'http://localhost:3005/uploads/soal-CIFT/2/e2.png', '2026-11-19 03:49:42.350024'
            ), (
                27, '', '90f72a07-0fa6-4218-8a65-4cdc828af6d3', 0, 'http://localhost:3005/uploads/soal-CIFT/2/f2.png', '2026-11-19 03:49:42.351400'
            ), (
                28, '', 'c80e1cb6-353f-4f74-81a0-4907ddb4cd17', 0, 'http://localhost:3005/uploads/soal-CIFT/2/a3.png', '2026-11-19 03:49:42.355674'
            ), (
                29, '', 'c80e1cb6-353f-4f74-81a0-4907ddb4cd17', 1, 'http://localhost:3005/uploads/soal-CIFT/2/b3.png', '2026-11-19 03:49:42.357409'
            ), (
                30, '', 'c80e1cb6-353f-4f74-81a0-4907ddb4cd17', 0, 'http://localhost:3005/uploads/soal-CIFT/2/c3.png', '2026-11-19 03:49:42.358884'
            ), (
                31, '', 'c80e1cb6-353f-4f74-81a0-4907ddb4cd17', 0, 'http://localhost:3005/uploads/soal-CIFT/2/d3.png', '2026-11-19 03:49:42.360238'
            ), (
                32, '', 'c80e1cb6-353f-4f74-81a0-4907ddb4cd17', 0, 'http://localhost:3005/uploads/soal-CIFT/2/e3.png', '2026-11-19 03:49:42.361682'
            ), (
                33, '', 'c80e1cb6-353f-4f74-81a0-4907ddb4cd17', 0, 'http://localhost:3005/uploads/soal-CIFT/2/f3.png', '2026-11-19 03:49:42.363201'
            ), (
                34, '', '44e0e528-bfda-4d09-ada0-19a4838a5814', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a1.png', '2026-11-19 03:49:42.366096'
            ), (
                35, '', '44e0e528-bfda-4d09-ada0-19a4838a5814', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/b1.png', '2026-11-19 03:49:42.367844'
            ), (
                36, '', '44e0e528-bfda-4d09-ada0-19a4838a5814', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c1.png', '2026-11-19 03:49:42.369254'
            ), (
                37, '', '44e0e528-bfda-4d09-ada0-19a4838a5814', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/d1.png', '2026-11-19 03:49:42.370614'
            ), (
                38, '', '44e0e528-bfda-4d09-ada0-19a4838a5814', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/e1.png', '2026-11-19 03:49:42.371999'
            ), (
                39, '', '44e0e528-bfda-4d09-ada0-19a4838a5814', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/f1.png', '2026-11-19 03:49:42.373345'
            ), (
                40, '', 'cb10931d-d8a9-44fb-9fe7-750e149e1a2f', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a2.png', '2026-11-19 03:49:42.376070'
            ), (
                41, '', 'cb10931d-d8a9-44fb-9fe7-750e149e1a2f', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/b2.png', '2026-11-19 03:49:42.377446'
            ), (
                42, '', 'cb10931d-d8a9-44fb-9fe7-750e149e1a2f', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c2.png', '2026-11-19 03:49:42.378922'
            ), (
                43, '', 'cb10931d-d8a9-44fb-9fe7-750e149e1a2f', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/d2.png', '2026-11-19 03:49:42.380331'
            ), (
                44, '', 'cb10931d-d8a9-44fb-9fe7-750e149e1a2f', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/e2.png', '2026-11-19 03:49:42.381788'
            ), (
                45, '', 'cb10931d-d8a9-44fb-9fe7-750e149e1a2f', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/f2.png', '2026-11-19 03:49:42.383183'
            ), (
                46, '', '7764035f-4240-42c0-ba54-868c1d1ff381', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a3.png', '2026-11-19 03:49:42.387837'
            ), (
                47, '', '7764035f-4240-42c0-ba54-868c1d1ff381', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/b3.png', '2026-11-19 03:49:42.389863'
            ), (
                48, '', '7764035f-4240-42c0-ba54-868c1d1ff381', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c3.png', '2026-11-19 03:49:42.391433'
            ), (
                49, '', '7764035f-4240-42c0-ba54-868c1d1ff381', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/d3.png', '2026-11-19 03:49:42.393630'
            ), (
                50, '', '7764035f-4240-42c0-ba54-868c1d1ff381', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/e3.png', '2026-11-19 03:49:42.395220'
            ), (
                51, '', '7764035f-4240-42c0-ba54-868c1d1ff381', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/f3.png', '2026-11-19 03:49:42.396908'
            ), (
                52, '', 'dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a4.png', '2026-11-19 03:49:42.400121'
            ), (
                53, '', 'dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/b4.png', '2026-11-19 03:49:42.401989'
            ), (
                54, '', 'dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c4.png', '2026-11-19 03:49:42.403477'
            ), (
                55, '', 'dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/d4.png', '2026-11-19 03:49:42.405078'
            ), (
                56, '', 'dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/e4.png', '2026-11-19 03:49:42.406795'
            ), (
                57, '', 'dcad27b9-8bdb-4ba1-a0d6-078e3e33abaf', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/f4.png', '2026-11-19 03:49:42.408385'
            ), (
                58, '', '1eec08b1-2e0f-476f-9f78-fd8fbeb756cb', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a5.png', '2026-11-19 03:49:42.411498'
            ), (
                59, '', '1eec08b1-2e0f-476f-9f78-fd8fbeb756cb', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/b5.png', '2026-11-19 03:49:42.412872'
            ), (
                60, '', '1eec08b1-2e0f-476f-9f78-fd8fbeb756cb', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c5.png', '2026-11-19 03:49:42.414199'
            ), (
                61, '', '1eec08b1-2e0f-476f-9f78-fd8fbeb756cb', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/d5.png', '2026-11-19 03:49:42.415559'
            ), (
                62, '', '1eec08b1-2e0f-476f-9f78-fd8fbeb756cb', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/e5.png', '2026-11-19 03:49:42.416975'
            ), (
                63, '', '1eec08b1-2e0f-476f-9f78-fd8fbeb756cb', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/f5.png', '2026-11-19 03:49:42.418399'
            ), (
                64, '', 'be84690e-5363-4079-a285-f77e7803c694', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a6.png', '2026-11-19 03:49:42.422873'
            ), (
                65, '', 'be84690e-5363-4079-a285-f77e7803c694', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/b6.png', '2026-11-19 03:49:42.424530'
            ), (
                66, '', 'be84690e-5363-4079-a285-f77e7803c694', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c6.png', '2026-11-19 03:49:42.425862'
            ), (
                67, '', 'be84690e-5363-4079-a285-f77e7803c694', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/d6.png', '2026-11-19 03:49:42.427372'
            ), (
                68, '', 'be84690e-5363-4079-a285-f77e7803c694', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/e6.png', '2026-11-19 03:49:42.428894'
            ), (
                69, '', 'be84690e-5363-4079-a285-f77e7803c694', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/f6.png', '2026-11-19 03:49:42.430294'
            ), (
                70, '', 'd6687ca0-c343-4957-a35f-cde2305de0a6', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/a1.png', '2026-11-19 03:49:42.433260'
            ), (
                71, '', 'd6687ca0-c343-4957-a35f-cde2305de0a6', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/b1.png', '2026-11-19 03:49:42.434730'
            ), (
                72, '', 'd6687ca0-c343-4957-a35f-cde2305de0a6', 1, 'http://localhost:3005/uploads/soal-CIFT/4-page/c1.png', '2026-11-19 03:49:42.436004'
            ), (
                73, '', 'd6687ca0-c343-4957-a35f-cde2305de0a6', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/d1.png', '2026-11-19 03:49:42.437355'
            ), (
                74, '', 'd6687ca0-c343-4957-a35f-cde2305de0a6', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/e1.png', '2026-11-19 03:49:42.438767'
            ), (
                75, '', 'd6687ca0-c343-4957-a35f-cde2305de0a6', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/f1.png', '2026-11-19 03:49:42.440457'
            ), (
                76, '', '7ef17fe8-c461-40d9-8d64-d64d8eb848fa', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/a2.png', '2026-11-19 03:49:42.443248'
            ), (
                77, '', '7ef17fe8-c461-40d9-8d64-d64d8eb848fa', 1, 'http://localhost:3005/uploads/soal-CIFT/4-page/b2.png', '2026-11-19 03:49:42.444618'
            ), (
                78, '', '7ef17fe8-c461-40d9-8d64-d64d8eb848fa', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/c2.png', '2026-11-19 03:49:42.445950'
            ), (
                79, '', '7ef17fe8-c461-40d9-8d64-d64d8eb848fa', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/d2.png', '2026-11-19 03:49:42.447372'
            ), (
                80, '', '7ef17fe8-c461-40d9-8d64-d64d8eb848fa', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/e2.png', '2026-11-19 03:49:42.448756'
            ), (
                81, '', '7ef17fe8-c461-40d9-8d64-d64d8eb848fa', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/f2.png', '2026-11-19 03:49:42.450086'
            ), (
                82, '', '4a3b4485-085a-4402-a01b-4ea1c2e182ff', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/a3.png', '2026-11-19 03:49:42.452788'
            ), (
                83, '', '4a3b4485-085a-4402-a01b-4ea1c2e182ff', 1, 'http://localhost:3005/uploads/soal-CIFT/4-page/b3.png', '2026-11-19 03:49:42.454083'
            ), (
                84, '', '4a3b4485-085a-4402-a01b-4ea1c2e182ff', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/c3.png', '2026-11-19 03:49:42.455333'
            ), (
                85, '', '4a3b4485-085a-4402-a01b-4ea1c2e182ff', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/d3.png', '2026-11-19 03:49:42.456678'
            ), (
                86, '', '4a3b4485-085a-4402-a01b-4ea1c2e182ff', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/e3.png', '2026-11-19 03:49:42.457955'
            ), (
                87, '', '4a3b4485-085a-4402-a01b-4ea1c2e182ff', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/f3.png', '2026-11-19 03:49:42.459195'
            ), (
                88, '', 'fca6d9f5-ec9b-4dec-affd-685ac52362bf', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/a4.png', '2026-11-19 03:49:42.461806'
            ), (
                89, '', 'fca6d9f5-ec9b-4dec-affd-685ac52362bf', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/b4.png', '2026-11-19 03:49:42.463101'
            ), (
                90, '', 'fca6d9f5-ec9b-4dec-affd-685ac52362bf', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/c4.png', '2026-11-19 03:49:42.464396'
            ), (
                91, '', 'fca6d9f5-ec9b-4dec-affd-685ac52362bf', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/d4.png', '2026-11-19 03:49:42.465703'
            ), (
                92, '', 'fca6d9f5-ec9b-4dec-affd-685ac52362bf', 1, 'http://localhost:3005/uploads/soal-CIFT/4-page/e4.png', '2026-11-19 03:49:42.466963'
            ), (
                93, '', 'fca6d9f5-ec9b-4dec-affd-685ac52362bf', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/f4.png', '2026-11-19 03:49:42.468228'
            ), (
                94, '', '00e73cf9-6021-4a2d-b63b-14d2a56d2db6', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/a1.png', '2026-11-19 03:49:42.472210'
            ), (
                95, '', '00e73cf9-6021-4a2d-b63b-14d2a56d2db6', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/b1.png', '2026-11-19 03:49:42.473503'
            ), (
                96, '', '00e73cf9-6021-4a2d-b63b-14d2a56d2db6', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/c1.png', '2026-11-19 03:49:42.474801'
            ), (
                97, '', '00e73cf9-6021-4a2d-b63b-14d2a56d2db6', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/d1.png', '2026-11-19 03:49:42.476176'
            ), (
                98, '', '00e73cf9-6021-4a2d-b63b-14d2a56d2db6', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/e1.png', '2026-11-19 03:49:42.477525'
            ), (
                99, '', '283b36aa-492f-4214-8d9f-7753984d86d5', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/a2.png', '2026-11-19 03:49:42.480144'
            ), (
                100, '', '283b36aa-492f-4214-8d9f-7753984d86d5', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/b2.png', '2026-11-19 03:49:42.481554'
            ), (
                101, '', '283b36aa-492f-4214-8d9f-7753984d86d5', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/c2.png', '2026-11-19 03:49:42.482843'
            ), (
                102, '', '283b36aa-492f-4214-8d9f-7753984d86d5', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/d2.png', '2026-11-19 03:49:42.484126'
            ), (
                103, '', '283b36aa-492f-4214-8d9f-7753984d86d5', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/e2.png', '2026-11-19 03:49:42.485351'
            ), (
                104, '', '41860551-5530-4038-bb57-a03f965d42d6', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/a1.png', '2026-11-19 03:49:42.489227'
            ), (
                105, '', '41860551-5530-4038-bb57-a03f965d42d6', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/b1.png', '2026-11-19 03:49:42.490624'
            ), (
                106, '', '41860551-5530-4038-bb57-a03f965d42d6', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/c1.png', '2026-11-19 03:49:42.491882'
            ), (
                107, '', '41860551-5530-4038-bb57-a03f965d42d6', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/d1.png', '2026-11-19 03:49:42.493139'
            ), (
                108, '', '41860551-5530-4038-bb57-a03f965d42d6', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/e1.png', '2026-11-19 03:49:42.494438'
            ), (
                109, '', 'dda1f472-efee-4c81-b020-2b45a3458017', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/a2.png', '2026-11-19 03:49:42.496957'
            ), (
                110, '', 'dda1f472-efee-4c81-b020-2b45a3458017', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/b2.png', '2026-11-19 03:49:42.498225'
            ), (
                111, '', 'dda1f472-efee-4c81-b020-2b45a3458017', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/c2.png', '2026-11-19 03:49:42.499511'
            ), (
                112, '', 'dda1f472-efee-4c81-b020-2b45a3458017', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/d2.png', '2026-11-19 03:49:42.500788'
            ), (
                113, '', 'dda1f472-efee-4c81-b020-2b45a3458017', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/e2.png', '2026-11-19 03:49:42.502154'
            ), (
                114, '', '4501ebea-bc37-45b8-b5e6-44118b606503', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/a3.png', '2026-11-19 03:49:42.505023'
            ), (
                115, '', '4501ebea-bc37-45b8-b5e6-44118b606503', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/b3.png', '2026-11-19 03:49:42.506364'
            ), (
                116, '', '4501ebea-bc37-45b8-b5e6-44118b606503', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/c3.png', '2026-11-19 03:49:42.507708'
            ), (
                117, '', '4501ebea-bc37-45b8-b5e6-44118b606503', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/d3.png', '2026-11-19 03:49:42.508956'
            ), (
                118, '', '4501ebea-bc37-45b8-b5e6-44118b606503', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/e3.png', '2026-11-19 03:49:42.510246'
            ), (
                119, '', 'b7de17e0-48cd-41cc-8f26-bc99b889184f', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/a4.png', '2026-11-19 03:49:42.512720'
            ), (
                120, '', 'b7de17e0-48cd-41cc-8f26-bc99b889184f', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/b4.png', '2026-11-19 03:49:42.513913'
            ), (
                121, '', 'b7de17e0-48cd-41cc-8f26-bc99b889184f', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/c4.png', '2026-11-19 03:49:42.515166'
            ), (
                122, '', 'b7de17e0-48cd-41cc-8f26-bc99b889184f', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/d4.png', '2026-11-19 03:49:42.516374'
            ), (
                123, '', 'b7de17e0-48cd-41cc-8f26-bc99b889184f', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/e4.png', '2026-11-19 03:49:42.517619'
            ), (
                124, '', '30bc5e6a-e612-4cca-85aa-29e93e7fa5ff', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/a5.png', '2026-11-19 03:49:42.520237'
            ), (
                125, '', '30bc5e6a-e612-4cca-85aa-29e93e7fa5ff', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/b5.png', '2026-11-19 03:49:42.521546'
            ), (
                126, '', '30bc5e6a-e612-4cca-85aa-29e93e7fa5ff', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/c5.png', '2026-11-19 03:49:42.522769'
            ), (
                127, '', '30bc5e6a-e612-4cca-85aa-29e93e7fa5ff', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/d5.png', '2026-11-19 03:49:42.524052'
            ), (
                128, '', '30bc5e6a-e612-4cca-85aa-29e93e7fa5ff', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/e5.png', '2026-11-19 03:49:42.525249'
            ), (
                129, '', 'c954cc60-7793-4dfc-a12d-ac3c1e5723a3', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/a6.png', '2026-11-19 03:49:42.527724'
            ), (
                130, '', 'c954cc60-7793-4dfc-a12d-ac3c1e5723a3', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/b6.png', '2026-11-19 03:49:42.528983'
            ), (
                131, '', 'c954cc60-7793-4dfc-a12d-ac3c1e5723a3', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/c6.png', '2026-11-19 03:49:42.530292'
            ), (
                132, '', 'c954cc60-7793-4dfc-a12d-ac3c1e5723a3', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/d6.png', '2026-11-19 03:49:42.531666'
            ), (
                133, '', 'c954cc60-7793-4dfc-a12d-ac3c1e5723a3', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/e6.png', '2026-11-19 03:49:42.532849'
            ), (
                134, '', '5c7b6be6-570a-409d-af50-a0e8b2a9227c', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/a1.png', '2026-11-19 03:49:42.536185'
            ), (
                135, '', '5c7b6be6-570a-409d-af50-a0e8b2a9227c', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/b1.png', '2026-11-19 03:49:42.537761'
            ), (
                136, '', '5c7b6be6-570a-409d-af50-a0e8b2a9227c', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c1.png', '2026-11-19 03:49:42.539128'
            ), (
                137, '', '5c7b6be6-570a-409d-af50-a0e8b2a9227c', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/d1.png', '2026-11-19 03:49:42.540484'
            ), (
                138, '', '5c7b6be6-570a-409d-af50-a0e8b2a9227c', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/e1.png', '2026-11-19 03:49:42.541727'
            ), (
                139, '', '98419f01-eb45-4fd5-8c4d-ee96a0145169', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/a2.png', '2026-11-19 03:49:42.544554'
            ), (
                140, '', '98419f01-eb45-4fd5-8c4d-ee96a0145169', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/b2.png', '2026-11-19 03:49:42.545784'
            ), (
                141, '', '98419f01-eb45-4fd5-8c4d-ee96a0145169', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c2.png', '2026-11-19 03:49:42.546940'
            ), (
                142, '', '98419f01-eb45-4fd5-8c4d-ee96a0145169', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/d2.png', '2026-11-19 03:49:42.548260'
            ), (
                143, '', '98419f01-eb45-4fd5-8c4d-ee96a0145169', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/e2.png', '2026-11-19 03:49:42.549698'
            ), (
                144, '', '6259bc67-d038-4d5b-990b-0e029c6790ed', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/a3.png', '2026-11-19 03:49:42.552720'
            ), (
                145, '', '6259bc67-d038-4d5b-990b-0e029c6790ed', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/b3.png', '2026-11-19 03:49:42.554034'
            ), (
                146, '', '6259bc67-d038-4d5b-990b-0e029c6790ed', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c3.png', '2026-11-19 03:49:42.555280'
            ), (
                147, '', '6259bc67-d038-4d5b-990b-0e029c6790ed', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/d3.png', '2026-11-19 03:49:42.558041'
            ), (
                148, '', '6259bc67-d038-4d5b-990b-0e029c6790ed', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/e3.png', '2026-11-19 03:49:42.559453'
            ), (
                149, '', '962c0aeb-9214-46c6-9ab5-00d3a24873de', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/a4.png', '2026-11-19 03:49:42.562028'
            ), (
                150, '', '962c0aeb-9214-46c6-9ab5-00d3a24873de', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/b4.png', '2026-11-19 03:49:42.563293'
            ), (
                151, '', '962c0aeb-9214-46c6-9ab5-00d3a24873de', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c4.png', '2026-11-19 03:49:42.564528'
            ), (
                152, '', '962c0aeb-9214-46c6-9ab5-00d3a24873de', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/d4.png', '2026-11-19 03:49:42.565754'
            ), (
                153, '', '962c0aeb-9214-46c6-9ab5-00d3a24873de', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/e4.png', '2026-11-19 03:49:42.567067'
            ), (
                154, '', 'ef2ab6d9-1488-43bf-8401-4509740f61b1', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/a5.png', '2026-11-19 03:49:42.570310'
            ), (
                155, '', 'ef2ab6d9-1488-43bf-8401-4509740f61b1', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/b5.png', '2026-11-19 03:49:42.571678'
            ), (
                156, '', 'ef2ab6d9-1488-43bf-8401-4509740f61b1', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c5.png', '2026-11-19 03:49:42.572890'
            ), (
                157, '', 'ef2ab6d9-1488-43bf-8401-4509740f61b1', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/d5.png', '2026-11-19 03:49:42.574205'
            ), (
                158, '', 'ef2ab6d9-1488-43bf-8401-4509740f61b1', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/e5.png', '2026-11-19 03:49:42.575586'
            ), (
                159, '', '4184e58f-dc00-4df8-b12f-4946032d5536', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/a6.png', '2026-11-19 03:49:42.578394'
            ), (
                160, '', '4184e58f-dc00-4df8-b12f-4946032d5536', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/b6.png', '2026-11-19 03:49:42.579715'
            ), (
                161, '', '4184e58f-dc00-4df8-b12f-4946032d5536', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/c6.png', '2026-11-19 03:49:42.580928'
            ), (
                162, '', '4184e58f-dc00-4df8-b12f-4946032d5536', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/d6.png', '2026-11-19 03:49:42.582204'
            ), (
                163, '', '4184e58f-dc00-4df8-b12f-4946032d5536', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/e6.png', '2026-11-19 03:49:42.583444'
            ), (
                164, '', 'ec3d1ee4-4631-497d-8495-f5481efb0c48', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/a7.png', '2026-11-19 03:49:42.586056'
            ), (
                165, '', 'ec3d1ee4-4631-497d-8495-f5481efb0c48', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/b7.png', '2026-11-19 03:49:42.587315'
            ), (
                166, '', 'ec3d1ee4-4631-497d-8495-f5481efb0c48', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/c7.png', '2026-11-19 03:49:42.588602'
            ), (
                167, '', 'ec3d1ee4-4631-497d-8495-f5481efb0c48', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/d7.png', '2026-11-19 03:49:42.589798'
            ), (
                168, '', 'ec3d1ee4-4631-497d-8495-f5481efb0c48', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/e7.png', '2026-11-19 03:49:42.591034'
            ), (
                169, '', 'bd2ab6e5-6818-4365-9ca9-0e88c4699cbc', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/a8.png', '2026-11-19 03:49:42.594168'
            ), (
                170, '', 'bd2ab6e5-6818-4365-9ca9-0e88c4699cbc', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/b8.png', '2026-11-19 03:49:42.595737'
            ), (
                171, '', 'bd2ab6e5-6818-4365-9ca9-0e88c4699cbc', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c8.png', '2026-11-19 03:49:42.597218'
            ), (
                172, '', 'bd2ab6e5-6818-4365-9ca9-0e88c4699cbc', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/d8.png', '2026-11-19 03:49:42.598570'
            ), (
                173, '', 'bd2ab6e5-6818-4365-9ca9-0e88c4699cbc', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/e8.png', '2026-11-19 03:49:42.599732'
            ), (
                174, '', '80aaa05e-1d46-4187-bfd0-ebd882589201', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/a1.png', '2026-11-19 03:49:42.603725'
            ), (
                175, '', '80aaa05e-1d46-4187-bfd0-ebd882589201', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/b1.png', '2026-11-19 03:49:42.604936'
            ), (
                176, '', '80aaa05e-1d46-4187-bfd0-ebd882589201', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/c1.png', '2026-11-19 03:49:42.606201'
            ), (
                177, '', '80aaa05e-1d46-4187-bfd0-ebd882589201', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/d1.png', '2026-11-19 03:49:42.607440'
            ), (
                178, '', '80aaa05e-1d46-4187-bfd0-ebd882589201', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/e1.png', '2026-11-19 03:49:42.608820'
            ), (
                179, '', '80aaa05e-1d46-4187-bfd0-ebd882589201', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/f1.png', '2026-11-19 03:49:42.610042'
            ), (
                180, '', 'f4f22e53-e3f2-4801-bcd0-a6e96ca194e0', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/a2.png', '2026-11-19 03:49:42.612438'
            ), (
                181, '', 'f4f22e53-e3f2-4801-bcd0-a6e96ca194e0', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/b2.png', '2026-11-19 03:49:42.613618'
            ), (
                182, '', 'f4f22e53-e3f2-4801-bcd0-a6e96ca194e0', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/c2.png', '2026-11-19 03:49:42.614817'
            ), (
                183, '', 'f4f22e53-e3f2-4801-bcd0-a6e96ca194e0', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/d2.png', '2026-11-19 03:49:42.616049'
            ), (
                184, '', 'f4f22e53-e3f2-4801-bcd0-a6e96ca194e0', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/e2.png', '2026-11-19 03:49:42.617293'
            ), (
                185, '', 'f4f22e53-e3f2-4801-bcd0-a6e96ca194e0', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/f2.png', '2026-11-19 03:49:42.618553'
            ), (
                186, '', '8c58c898-7fce-46e3-8029-0b8aa08bff9d', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/a3.png', '2026-11-19 03:49:42.621137'
            ), (
                187, '', '8c58c898-7fce-46e3-8029-0b8aa08bff9d', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/b3.png', '2026-11-19 03:49:42.622473'
            ), (
                188, '', '8c58c898-7fce-46e3-8029-0b8aa08bff9d', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/c3.png', '2026-11-19 03:49:42.623771'
            ), (
                189, '', '8c58c898-7fce-46e3-8029-0b8aa08bff9d', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/d3.png', '2026-11-19 03:49:42.624972'
            ), (
                190, '', '8c58c898-7fce-46e3-8029-0b8aa08bff9d', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/e3.png', '2026-11-19 03:49:42.626264'
            ), (
                191, '', '8c58c898-7fce-46e3-8029-0b8aa08bff9d', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/f3.png', '2026-11-19 03:49:42.627696'
            ), (
                192, '', '2ab29dd5-24d8-43e8-b37e-7de68a3de19b', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/a1.png', '2026-11-19 03:49:42.631574'
            ), (
                193, '', '2ab29dd5-24d8-43e8-b37e-7de68a3de19b', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/b1.png', '2026-11-19 03:49:42.632866'
            ), (
                194, '', '2ab29dd5-24d8-43e8-b37e-7de68a3de19b', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/c1.png', '2026-11-19 03:49:42.634171'
            ), (
                195, '', '2ab29dd5-24d8-43e8-b37e-7de68a3de19b', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/d1.png', '2026-11-19 03:49:42.635473'
            ), (
                196, '', '2ab29dd5-24d8-43e8-b37e-7de68a3de19b', 1, 'http://localhost:3005/uploads/soal-CIFT/9-page/e1.png', '2026-11-19 03:49:42.636697'
            ), (
                197, '', '2ab29dd5-24d8-43e8-b37e-7de68a3de19b', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/f1.png', '2026-11-19 03:49:42.637878'
            ), (
                198, '', 'ec39d52b-e3dc-4a22-add0-93fde37b7e8c', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/a2.png', '2026-11-19 03:49:42.640425'
            ), (
                199, '', 'ec39d52b-e3dc-4a22-add0-93fde37b7e8c', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/b2.png', '2026-11-19 03:49:42.641720'
            ), (
                200, '', 'ec39d52b-e3dc-4a22-add0-93fde37b7e8c', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/c2.png', '2026-11-19 03:49:42.642977'
            ), (
                201, '', 'ec39d52b-e3dc-4a22-add0-93fde37b7e8c', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/d2.png', '2026-11-19 03:49:42.644226'
            ), (
                202, '', 'ec39d52b-e3dc-4a22-add0-93fde37b7e8c', 1, 'http://localhost:3005/uploads/soal-CIFT/9-page/e2.png', '2026-11-19 03:49:42.645444'
            ), (
                203, '', 'ec39d52b-e3dc-4a22-add0-93fde37b7e8c', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/f2.png', '2026-11-19 03:49:42.646775'
            ), (
                204, '', '0530f8aa-d01e-4326-a19e-71b542e60e16', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/a3.png', '2026-11-19 03:49:42.650123'
            ), (
                205, '', '0530f8aa-d01e-4326-a19e-71b542e60e16', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/b3.png', '2026-11-19 03:49:42.651613'
            ), (
                206, '', '0530f8aa-d01e-4326-a19e-71b542e60e16', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/c3.png', '2026-11-19 03:49:42.653058'
            ), (
                207, '', '0530f8aa-d01e-4326-a19e-71b542e60e16', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/d3.png', '2026-11-19 03:49:42.654409'
            ), (
                208, '', '0530f8aa-d01e-4326-a19e-71b542e60e16', 1, 'http://localhost:3005/uploads/soal-CIFT/9-page/e3.png', '2026-11-19 03:49:42.655615'
            ), (
                209, '', '0530f8aa-d01e-4326-a19e-71b542e60e16', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/f3.png', '2026-11-19 03:49:42.656954'
            ), (
                210, '', '8b9661cc-b483-4dfe-a548-1fe60379c0cc', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/a4.png', '2026-11-19 03:49:42.659741'
            ), (
                211, '', '8b9661cc-b483-4dfe-a548-1fe60379c0cc', 1, 'http://localhost:3005/uploads/soal-CIFT/9-page/b4.png', '2026-11-19 03:49:42.660941'
            ), (
                212, '', '8b9661cc-b483-4dfe-a548-1fe60379c0cc', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/c4.png', '2026-11-19 03:49:42.662146'
            ), (
                213, '', '8b9661cc-b483-4dfe-a548-1fe60379c0cc', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/d4.png', '2026-11-19 03:49:42.663316'
            ), (
                214, '', '8b9661cc-b483-4dfe-a548-1fe60379c0cc', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/e4.png', '2026-11-19 03:49:42.664543'
            ), (
                215, '', '8b9661cc-b483-4dfe-a548-1fe60379c0cc', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/f4.png', '2026-11-19 03:49:42.665720'
            ), (
                216, '', '27b797eb-f13c-44ef-b2c8-050e6f80c3e1', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/a5.png', '2026-11-19 03:49:42.668094'
            ), (
                217, '', '27b797eb-f13c-44ef-b2c8-050e6f80c3e1', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/b5.png', '2026-11-19 03:49:42.669353'
            ), (
                218, '', '27b797eb-f13c-44ef-b2c8-050e6f80c3e1', 1, 'http://localhost:3005/uploads/soal-CIFT/9-page/c5.png', '2026-11-19 03:49:42.671691'
            ), (
                219, '', '27b797eb-f13c-44ef-b2c8-050e6f80c3e1', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/d5.png', '2026-11-19 03:49:42.672896'
            ), (
                220, '', '27b797eb-f13c-44ef-b2c8-050e6f80c3e1', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/e5.png', '2026-11-19 03:49:42.674098'
            ), (
                221, '', '27b797eb-f13c-44ef-b2c8-050e6f80c3e1', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/f5.png', '2026-11-19 03:49:42.675350'
            ), (
                222, '', '0eb9ea31-7644-45a0-b2ca-4d707e9d92b4', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/a1.png', '2026-11-19 03:49:42.677891'
            ), (
                223, '', '0eb9ea31-7644-45a0-b2ca-4d707e9d92b4', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b1.png', '2026-11-19 03:49:42.679165'
            ), (
                224, '', '0eb9ea31-7644-45a0-b2ca-4d707e9d92b4', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c1.png', '2026-11-19 03:49:42.680451'
            ), (
                225, '', '0eb9ea31-7644-45a0-b2ca-4d707e9d92b4', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/d1.png', '2026-11-19 03:49:42.681796'
            ), (
                226, '', '0eb9ea31-7644-45a0-b2ca-4d707e9d92b4', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e1.png', '2026-11-19 03:49:42.683066'
            ), (
                227, '', '0eb9ea31-7644-45a0-b2ca-4d707e9d92b4', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f1.png', '2026-11-19 03:49:42.684364'
            ), (
                228, '', '39370496-5d6b-4b84-9c51-fd53b5b0081c', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/a2.png', '2026-11-19 03:49:42.686735'
            ), (
                229, '', '39370496-5d6b-4b84-9c51-fd53b5b0081c', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b2.png', '2026-11-19 03:49:42.687916'
            ), (
                230, '', '39370496-5d6b-4b84-9c51-fd53b5b0081c', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c2.png', '2026-11-19 03:49:42.689192'
            ), (
                231, '', '39370496-5d6b-4b84-9c51-fd53b5b0081c', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d2.png', '2026-11-19 03:49:42.690612'
            ), (
                232, '', '39370496-5d6b-4b84-9c51-fd53b5b0081c', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/e2.png', '2026-11-19 03:49:42.691920'
            ), (
                233, '', '39370496-5d6b-4b84-9c51-fd53b5b0081c', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f2.png', '2026-11-19 03:49:42.693173'
            ), (
                234, '', 'c5290ea0-bd76-4a36-b60e-b7e9473f1345', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/a3.png', '2026-11-19 03:49:42.695752'
            ), (
                235, '', 'c5290ea0-bd76-4a36-b60e-b7e9473f1345', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b3.png', '2026-11-19 03:49:42.696930'
            ), (
                236, '', 'c5290ea0-bd76-4a36-b60e-b7e9473f1345', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c3.png', '2026-11-19 03:49:42.698175'
            ), (
                237, '', 'c5290ea0-bd76-4a36-b60e-b7e9473f1345', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d3.png', '2026-11-19 03:49:42.699394'
            ), (
                238, '', 'c5290ea0-bd76-4a36-b60e-b7e9473f1345', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/e3.png', '2026-11-19 03:49:42.700713'
            ), (
                239, '', 'c5290ea0-bd76-4a36-b60e-b7e9473f1345', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f3.png', '2026-11-19 03:49:42.701861'
            ), (
                240, '', 'f42ab0d9-124b-46d7-ae15-c63afbc236f2', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/a4.png', '2026-11-19 03:49:42.705665'
            ), (
                241, '', 'f42ab0d9-124b-46d7-ae15-c63afbc236f2', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b4.png', '2026-11-19 03:49:42.707155'
            ), (
                242, '', 'f42ab0d9-124b-46d7-ae15-c63afbc236f2', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c4.png', '2026-11-19 03:49:42.708538'
            ), (
                243, '', 'f42ab0d9-124b-46d7-ae15-c63afbc236f2', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d4.png', '2026-11-19 03:49:42.709977'
            ), (
                244, '', 'f42ab0d9-124b-46d7-ae15-c63afbc236f2', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e4.png', '2026-11-19 03:49:42.711354'
            ), (
                245, '', 'f42ab0d9-124b-46d7-ae15-c63afbc236f2', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f4.png', '2026-11-19 03:49:42.712749'
            ), (
                246, '', '5612a74d-69f2-4734-a7a1-7901174d31ef', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/a5.png', '2026-11-19 03:49:42.715336'
            ), (
                247, '', '5612a74d-69f2-4734-a7a1-7901174d31ef', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b5.png', '2026-11-19 03:49:42.716532'
            ), (
                248, '', '5612a74d-69f2-4734-a7a1-7901174d31ef', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c5.png', '2026-11-19 03:49:42.717792'
            ), (
                249, '', '5612a74d-69f2-4734-a7a1-7901174d31ef', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d5.png', '2026-11-19 03:49:42.719411'
            ), (
                250, '', '5612a74d-69f2-4734-a7a1-7901174d31ef', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e5.png', '2026-11-19 03:49:42.720870'
            ), (
                251, '', '5612a74d-69f2-4734-a7a1-7901174d31ef', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f5.png', '2026-11-19 03:49:42.722238'
            ), (
                252, '', '348581d7-efc9-4fb4-aa7d-28137ecef6e7', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/a6.png', '2026-11-19 03:49:42.724784'
            ), (
                253, '', '348581d7-efc9-4fb4-aa7d-28137ecef6e7', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b6.png', '2026-11-19 03:49:42.726022'
            ), (
                254, '', '348581d7-efc9-4fb4-aa7d-28137ecef6e7', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c6.png', '2026-11-19 03:49:42.727216'
            ), (
                255, '', '348581d7-efc9-4fb4-aa7d-28137ecef6e7', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d6.png', '2026-11-19 03:49:42.728403'
            ), (
                256, '', '348581d7-efc9-4fb4-aa7d-28137ecef6e7', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e6.png', '2026-11-19 03:49:42.729664'
            ), (
                257, '', '348581d7-efc9-4fb4-aa7d-28137ecef6e7', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/f6.png', '2026-11-19 03:49:42.730890'
            ), (
                258, '', '29eeee26-bd93-485e-9d1c-2f7d39c60b7b', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/a7.png', '2026-11-19 03:49:42.733378'
            ), (
                259, '', '29eeee26-bd93-485e-9d1c-2f7d39c60b7b', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b7.png', '2026-11-19 03:49:42.734560'
            ), (
                260, '', '29eeee26-bd93-485e-9d1c-2f7d39c60b7b', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/c7.png', '2026-11-19 03:49:42.735735'
            ), (
                261, '', '29eeee26-bd93-485e-9d1c-2f7d39c60b7b', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d7.png', '2026-11-19 03:49:42.736986'
            ), (
                262, '', '29eeee26-bd93-485e-9d1c-2f7d39c60b7b', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e7.png', '2026-11-19 03:49:42.738185'
            ), (
                263, '', '29eeee26-bd93-485e-9d1c-2f7d39c60b7b', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f7.png', '2026-11-19 03:49:42.739474'
            ), (
                264, '', '654e346d-05a3-4b99-8774-b673905d52c3', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/a8.png', '2026-11-19 03:49:42.741893'
            ), (
                265, '', '654e346d-05a3-4b99-8774-b673905d52c3', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b8.png', '2026-11-19 03:49:42.743165'
            ), (
                266, '', '654e346d-05a3-4b99-8774-b673905d52c3', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/c8.png', '2026-11-19 03:49:42.744418'
            ), (
                267, '', '654e346d-05a3-4b99-8774-b673905d52c3', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d8.png', '2026-11-19 03:49:42.745624'
            ), (
                268, '', '654e346d-05a3-4b99-8774-b673905d52c3', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e8.png', '2026-11-19 03:49:42.746885'
            ), (
                269, '', '654e346d-05a3-4b99-8774-b673905d52c3', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f8.png', '2026-11-19 03:49:42.748147'
            ), (
                270, '', 'd7363a9d-c98d-4872-b0be-e0842dfcf99c', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/a1.png', '2026-11-19 03:49:42.751872'
            ), (
                271, '', 'd7363a9d-c98d-4872-b0be-e0842dfcf99c', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/b1.png', '2026-11-19 03:49:42.753148'
            ), (
                272, '', 'd7363a9d-c98d-4872-b0be-e0842dfcf99c', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/c1.png', '2026-11-19 03:49:42.754469'
            ), (
                273, '', 'd7363a9d-c98d-4872-b0be-e0842dfcf99c', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/d1.png', '2026-11-19 03:49:42.755796'
            ), (
                274, '', 'd7363a9d-c98d-4872-b0be-e0842dfcf99c', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/e1.png', '2026-11-19 03:49:42.756973'
            ), (
                275, '', '116e3226-7c44-41b0-be00-2d595b394c60', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/a2.png', '2026-11-19 03:49:42.760735'
            ), (
                276, '', '116e3226-7c44-41b0-be00-2d595b394c60', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/b2.png', '2026-11-19 03:49:42.762499'
            ), (
                277, '', '116e3226-7c44-41b0-be00-2d595b394c60', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/c2.png', '2026-11-19 03:49:42.763845'
            ), (
                278, '', '116e3226-7c44-41b0-be00-2d595b394c60', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/d2.png', '2026-11-19 03:49:42.765244'
            ), (
                279, '', '116e3226-7c44-41b0-be00-2d595b394c60', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/e2.png', '2026-11-19 03:49:42.766704'
            ), (
                280, '', 'f571aafc-eab4-441f-8fda-29d8afc0cf84', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/a3.png', '2026-11-19 03:49:42.769719'
            ), (
                281, '', 'f571aafc-eab4-441f-8fda-29d8afc0cf84', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/b3.png', '2026-11-19 03:49:42.770883'
            ), (
                282, '', 'f571aafc-eab4-441f-8fda-29d8afc0cf84', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/c3.png', '2026-11-19 03:49:42.772085'
            ), (
                283, '', 'f571aafc-eab4-441f-8fda-29d8afc0cf84', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/d3.png', '2026-11-19 03:49:42.773323'
            ), (
                284, '', 'f571aafc-eab4-441f-8fda-29d8afc0cf84', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/e3.png', '2026-11-19 03:49:42.774495'
            ), (
                285, '', 'ba57a6ee-9320-42b3-a363-4516650068fb', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/a1.png', '2026-11-19 03:49:42.778328'
            ), (
                286, '', 'ba57a6ee-9320-42b3-a363-4516650068fb', 1, 'http://localhost:3005/uploads/soal-CIFT/12-page/b1.png', '2026-11-19 03:49:42.779562'
            ), (
                287, '', 'ba57a6ee-9320-42b3-a363-4516650068fb', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/c1.png', '2026-11-19 03:49:42.780932'
            ), (
                288, '', 'ba57a6ee-9320-42b3-a363-4516650068fb', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/d1.png', '2026-11-19 03:49:42.782256'
            ), (
                289, '', 'ba57a6ee-9320-42b3-a363-4516650068fb', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/e1.png', '2026-11-19 03:49:42.783554'
            ), (
                290, '', '6de1658b-04dc-4426-8560-bbf5a868de91', 1, 'http://localhost:3005/uploads/soal-CIFT/12-page/a2.png', '2026-11-19 03:49:42.786312'
            ), (
                291, '', '6de1658b-04dc-4426-8560-bbf5a868de91', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/b2.png', '2026-11-19 03:49:42.787569'
            ), (
                292, '', '6de1658b-04dc-4426-8560-bbf5a868de91', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/c2.png', '2026-11-19 03:49:42.788742'
            ), (
                293, '', '6de1658b-04dc-4426-8560-bbf5a868de91', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/d2.png', '2026-11-19 03:49:42.789985'
            ), (
                294, '', '6de1658b-04dc-4426-8560-bbf5a868de91', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/e2.png', '2026-11-19 03:49:42.791182'
            ), (
                295, '', '72b884af-4fd9-47c4-8610-158a858cd62c', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/a3.png', '2026-11-19 03:49:42.793625'
            ), (
                296, '', '72b884af-4fd9-47c4-8610-158a858cd62c', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/b3.png', '2026-11-19 03:49:42.794816'
            ), (
                297, '', '72b884af-4fd9-47c4-8610-158a858cd62c', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/c3.png', '2026-11-19 03:49:42.796063'
            ), (
                298, '', '72b884af-4fd9-47c4-8610-158a858cd62c', 1, 'http://localhost:3005/uploads/soal-CIFT/12-page/d3.png', '2026-11-19 03:49:42.797353'
            ), (
                299, '', '72b884af-4fd9-47c4-8610-158a858cd62c', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/e3.png', '2026-11-19 03:49:42.798667'
            ), (
                300, '', '4fb7499a-20cc-403d-a8be-421e6ee64c3c', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/a4.png', '2026-11-19 03:49:42.801167'
            ), (
                301, '', '4fb7499a-20cc-403d-a8be-421e6ee64c3c', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/b4.png', '2026-11-19 03:49:42.802426'
            ), (
                302, '', '4fb7499a-20cc-403d-a8be-421e6ee64c3c', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/c4.png', '2026-11-19 03:49:42.803692'
            ), (
                303, '', '4fb7499a-20cc-403d-a8be-421e6ee64c3c', 1, 'http://localhost:3005/uploads/soal-CIFT/12-page/d4.png', '2026-11-19 03:49:42.804945'
            ), (
                304, '', '4fb7499a-20cc-403d-a8be-421e6ee64c3c', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/e4.png', '2026-11-19 03:49:42.806229'
            ), (
                305, '', '404e4898-962c-4dd6-a9be-b3744939b4e8', 1, 'http://localhost:3005/uploads/soal-CIFT/12-page/a5.png', '2026-11-19 03:49:42.808732'
            ), (
                306, '', '404e4898-962c-4dd6-a9be-b3744939b4e8', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/b5.png', '2026-11-19 03:49:42.809996'
            ), (
                307, '', '404e4898-962c-4dd6-a9be-b3744939b4e8', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/c5.png', '2026-11-19 03:49:42.811257'
            ), (
                308, '', '404e4898-962c-4dd6-a9be-b3744939b4e8', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/d5.png', '2026-11-19 03:49:42.812493'
            ), (
                309, '', '404e4898-962c-4dd6-a9be-b3744939b4e8', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/e5.png', '2026-11-19 03:49:42.813710'
            ), (
                310, '', 'ee710d22-38dd-4aa6-81a4-321ef4ad5ffd', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/a1.png', '2026-11-19 03:49:42.817336'
            ), (
                311, '', 'ee710d22-38dd-4aa6-81a4-321ef4ad5ffd', 1, 'http://localhost:3005/uploads/soal-CIFT/Last-page/b1.png', '2026-11-19 03:49:42.818773'
            ), (
                312, '', 'ee710d22-38dd-4aa6-81a4-321ef4ad5ffd', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/c1.png', '2026-11-19 03:49:42.820209'
            ), (
                313, '', 'ee710d22-38dd-4aa6-81a4-321ef4ad5ffd', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/d1.png', '2026-11-19 03:49:42.821655'
            ), (
                314, '', 'ee710d22-38dd-4aa6-81a4-321ef4ad5ffd', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/e1.png', '2026-11-19 03:49:42.823112'
            ), (
                315, '', '281e1fda-e1da-44a1-9ffe-0cec0f1f032a', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/a2.png', '2026-11-19 03:49:42.825825'
            ), (
                316, '', '281e1fda-e1da-44a1-9ffe-0cec0f1f032a', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/b2.png', '2026-11-19 03:49:42.827079'
            ), (
                317, '', '281e1fda-e1da-44a1-9ffe-0cec0f1f032a', 1, 'http://localhost:3005/uploads/soal-CIFT/Last-page/c2.png', '2026-11-19 03:49:42.828329'
            ), (
                318, '', '281e1fda-e1da-44a1-9ffe-0cec0f1f032a', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/d2.png', '2026-11-19 03:49:42.829639'
            ), (
                319, '', '281e1fda-e1da-44a1-9ffe-0cec0f1f032a', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/e2.png', '2026-11-19 03:49:42.830845'
            ), (
                320, '', 'af0ea1a9-d66a-44d2-9a30-318777b32b05', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/a3.png', '2026-11-19 03:49:42.833438'
            ), (
                321, '', 'af0ea1a9-d66a-44d2-9a30-318777b32b05', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/b3.png', '2026-11-19 03:49:42.834706'
            ), (
                322, '', 'af0ea1a9-d66a-44d2-9a30-318777b32b05', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/c3.png', '2026-11-19 03:49:42.835892'
            ), (
                323, '', 'af0ea1a9-d66a-44d2-9a30-318777b32b05', 1, 'http://localhost:3005/uploads/soal-CIFT/Last-page/d3.png', '2026-11-19 03:49:42.837201'
            ), (
                324, '', 'af0ea1a9-d66a-44d2-9a30-318777b32b05', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/e3.png', '2026-11-19 03:49:42.838483'
            ), (
                325, '', '92b63413-839a-4d9d-806d-10408acea26d', 1, 'http://localhost:3005/uploads/soal-CIFT/Last-page/a4.png', '2026-11-19 03:49:42.841063'
            ), (
                326, '', '92b63413-839a-4d9d-806d-10408acea26d', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/b4.png', '2026-11-19 03:49:42.842331'
            ), (
                327, '', '92b63413-839a-4d9d-806d-10408acea26d', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/c4.png', '2026-11-19 03:49:42.843594'
            ), (
                328, '', '92b63413-839a-4d9d-806d-10408acea26d', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/d4.png', '2026-11-19 03:49:42.844803'
            ), (
                329, '', '92b63413-839a-4d9d-806d-10408acea26d', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/e4.png', '2026-11-19 03:49:42.845969'
            ), (
                330, '', '47cda690-1b5a-4531-92a1-d01e041ff190', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/a5.png', '2026-11-19 03:49:42.848537'
            ), (
                331, '', '47cda690-1b5a-4531-92a1-d01e041ff190', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/b5.png', '2026-11-19 03:49:42.849814'
            ), (
                332, '', '47cda690-1b5a-4531-92a1-d01e041ff190', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/c5.png', '2026-11-19 03:49:42.851058'
            ), (
                333, '', '47cda690-1b5a-4531-92a1-d01e041ff190', 1, 'http://localhost:3005/uploads/soal-CIFT/Last-page/d5.png', '2026-11-19 03:49:42.852341'
            ), (
                334, '', '47cda690-1b5a-4531-92a1-d01e041ff190', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/e5.png', '2026-11-19 03:49:42.853639'
            ), (
                335, 'Saya orang optimis', '8820ed96-4237-4b76-b1f7-04a6ba57ee33', 1, NULL, '2026-11-19 03:49:45.617707'
            ), (
                336, 'Saya orang pesimis', '8820ed96-4237-4b76-b1f7-04a6ba57ee33', 0, NULL, '2026-11-19 03:49:45.619309'
            ), (
                337, 'Saya seorang pekerja keras', '6a507ee3-dbc1-4eeb-80db-9ff27e7b1022', 1, NULL, '2026-11-19 03:49:45.623903'
            ), (
                338, 'Saya tidak suka uring - uringan', '6a507ee3-dbc1-4eeb-80db-9ff27e7b1022', 0, NULL, '2026-11-19 03:49:45.626420'
            ), (
                339, 'Saya suka menghasilkan pekerjaan yang lebih baik daripada orang lain', '3a2e45dd-489c-41fa-b62b-43613212c92a', 1, NULL, '2026-11-19 03:49:45.629827'
            ), (
                340, 'Saya akan tetap menangani suatu pekerjaan sampai selesai.', '3a2e45dd-489c-41fa-b62b-43613212c92a', 0, NULL, '2026-11-19 03:49:45.631352'
            ), (
                341, 'Saya suka menunjukan pada orang lain cara melakukan sesuatu', 'b3c11233-da27-46a2-831a-12805a34480d', 1, NULL, '2026-11-19 03:49:45.634192'
            ), (
                342, 'Saya ingin berusaha sebaik mungkin', 'b3c11233-da27-46a2-831a-12805a34480d', 0, NULL, '2026-11-19 03:49:45.635663'
            ), (
                343, 'Saya suka melucu', 'aefd2ea4-1a06-4e4b-8cb0-ba4d5750e7e5', 1, NULL, '2026-11-19 03:49:45.638751'
            ), (
                344, 'Saya senang memberitahu orang lain hal-hal yang harus dikerjakan.', 'aefd2ea4-1a06-4e4b-8cb0-ba4d5750e7e5', 0, NULL, '2026-11-19 03:49:45.640073'
            ), (
                345, 'Saya suka bergabung dengan kelompok', 'fd104ff7-1ca0-499e-8757-c3c204bd6b51', 1, NULL, '2026-11-19 03:49:45.642716'
            ), (
                346, 'Saya senang diperhatikan oleh kelompok', 'fd104ff7-1ca0-499e-8757-c3c204bd6b51', 0, NULL, '2026-11-19 03:49:45.643908'
            ), (
                347, 'Saya suka menjalin hubungan pribadi yang akrab', '7010d43b-e937-4543-9748-fc999d08abdb', 1, NULL, '2026-11-19 03:49:45.646451'
            ), (
                348, 'Saya suka berteman dengan kelompok', '7010d43b-e937-4543-9748-fc999d08abdb', 0, NULL, '2026-11-19 03:49:45.647809'
            ), (
                349, 'Saya dapat cepat berubah jika merasa perlu', '4d4c33b4-a637-40ea-8a71-4281dc49621f', 1, NULL, '2026-11-19 03:49:45.650605'
            ), (
                350, 'Saya suka berusaha menjalin hubungan pribadi yang akrab', '4d4c33b4-a637-40ea-8a71-4281dc49621f', 0, NULL, '2026-11-19 03:49:45.651911'
            ), (
                351, 'Saya suka menyerang kembali jika benar-benar disakiti', '015c45f9-fb4d-433f-8b5c-6ad04be71785', 1, NULL, '2026-11-19 03:49:45.654755'
            ), (
                352, 'Saya suka melakukan hal-hal yang baru dan berbeda', '015c45f9-fb4d-433f-8b5c-6ad04be71785', 0, NULL, '2026-11-19 03:49:45.656037'
            ), (
                353, 'Saya ingin agar atasan saya menyukai saya', '7bbd23b1-615d-4b43-b862-10bef8734195', 1, NULL, '2026-11-19 03:49:45.659343'
            ), (
                354, 'Saya suka menegur orang lain jika mereka melakukan kesalahan', '7bbd23b1-615d-4b43-b862-10bef8734195', 0, NULL, '2026-11-19 03:49:45.660589'
            ), (
                355, 'Saya ska mengikuti petunjuk-petunjuk yang diberikan pada saya', 'b1a78fa0-1535-4468-a773-7d026ae02b4d', 1, NULL, '2026-11-19 03:49:45.663169'
            ), (
                356, 'Saya suka menyenangkan orang-orang yang menjadi atasan saya', 'b1a78fa0-1535-4468-a773-7d026ae02b4d', 0, NULL, '2026-11-19 03:49:45.664506'
            ), (
                357, 'Saya berusaha keras sekali', '4e46ff3d-24fe-4bb6-9975-246041263321', 1, NULL, '2026-11-19 03:49:45.668521'
            ), (
                358, 'Saya seorang yang teratur. Saya meletakan segala sesuatu pada tempatnya', '4e46ff3d-24fe-4bb6-9975-246041263321', 0, NULL, '2026-11-19 03:49:45.669786'
            ), (
                359, 'Saya dapat membuat orang lain melakukan apa yang saya inginkan', '42eddbc0-c9c9-4118-85a9-2afe38592064', 1, NULL, '2026-11-19 03:49:45.672443'
            ), (
                360, 'Saya tidak mudah marah', '42eddbc0-c9c9-4118-85a9-2afe38592064', 0, NULL, '2026-11-19 03:49:45.673794'
            ), (
                361, 'Saya suka memberitahu kelompok, hal-hal yang harus mereka kerjakan', 'f65c1cec-4c83-4030-81a9-b36630919e88', 1, NULL, '2026-11-19 03:49:45.676517'
            ), (
                362, 'Saya selalu bertahan pada suatu pekerjaan sampai selesai', 'f65c1cec-4c83-4030-81a9-b36630919e88', 0, NULL, '2026-11-19 03:49:45.677769'
            ), (
                363, 'Saya ingin menjadi orang yang penuh gairah dan menarik', '1cab3c6d-2de1-469a-b73c-85bc5e316c3e', 1, NULL, '2026-11-19 03:49:45.681366'
            ), (
                364, 'Saya ingin menjadi orang yang sangat berhasil', '1cab3c6d-2de1-469a-b73c-85bc5e316c3e', 0, NULL, '2026-11-19 03:49:45.682604'
            ), (
                365, 'Saya ingin menjadi bagian dalam kelompok', 'fdc84ad2-71ed-4a4c-a356-5cefd5012561', 1, NULL, '2026-11-19 03:49:45.685250'
            ), (
                366, 'Saya suka membantu orang lain mengambil keputusan', 'fdc84ad2-71ed-4a4c-a356-5cefd5012561', 0, NULL, '2026-11-19 03:49:45.686529'
            ), (
                367, 'Saya cemas bila seseorang tidak menyukai saya', '335d8f5a-020a-47eb-8e28-dd53debae7e8', 1, NULL, '2026-11-19 03:49:45.689220'
            ), (
                368, 'Saya ingin agar orang lain memperhatikan saya', '335d8f5a-020a-47eb-8e28-dd53debae7e8', 0, NULL, '2026-11-19 03:49:45.690502'
            ), (
                369, 'Saya suka mencoba hal-hal baru', '4515ae4e-4797-4bbd-b7d7-4f226911c27d', 1, NULL, '2026-11-19 03:49:45.693267'
            ), (
                370, 'Saya lebih suka bekerja bersama orang lain daripada sendiri', '4515ae4e-4797-4bbd-b7d7-4f226911c27d', 0, NULL, '2026-11-19 03:49:45.694564'
            ), (
                371, 'Kadang-kadang saya menyalahkan orang lain jika ada yang tidak beres', '67654ca3-b500-4fc6-9e78-036660126838', 1, NULL, '2026-11-19 03:49:45.698140'
            ), (
                372, 'Saya merasa terganggu jika seseorang tidak menyukai saya', '67654ca3-b500-4fc6-9e78-036660126838', 0, NULL, '2026-11-19 03:49:45.699475'
            ), (
                373, 'Saya suka menyenangkan orang yang menjadi atasan saya', '773a6621-a9b4-4386-97a7-0e6d6d03bffe', 1, NULL, '2026-11-19 03:49:45.702338'
            ), (
                374, 'Saya senang mencoba pekerjaan yang baru dan berbeda', '773a6621-a9b4-4386-97a7-0e6d6d03bffe', 0, NULL, '2026-11-19 03:49:45.703711'
            ), (
                375, 'Saya menyukai petunjuk-petunjuk terperinci untuk melaksanakan tugas', 'ae2aa88e-0a5f-4c72-8177-f59f068d21a9', 1, NULL, '2026-11-19 03:49:45.706346'
            ), (
                376, 'Saya suka memberitahu orang lain apabila mereka menjengkelkan', 'ae2aa88e-0a5f-4c72-8177-f59f068d21a9', 0, NULL, '2026-11-19 03:49:45.707623'
            ), (
                377, 'Saya selalu berusaha keras', '95e3bcc1-f427-45c2-b5d1-6de9b3dd04de', 1, NULL, '2026-11-19 03:49:45.711757'
            ), (
                378, 'Saya selalu melaksanakan setiap langkah dengan sangat hati-hati', '95e3bcc1-f427-45c2-b5d1-6de9b3dd04de', 0, NULL, '2026-11-19 03:49:45.713076'
            ), (
                379, 'Saya seorang pemimpin yang baik', 'e7b7d9ef-517c-4bf2-87b8-1f0c7be4b845', 1, NULL, '2026-11-19 03:49:45.715813'
            ), (
                380, 'Saya menata pekerjaan dengan baik', 'e7b7d9ef-517c-4bf2-87b8-1f0c7be4b845', 0, NULL, '2026-11-19 03:49:45.717185'
            ), (
                381, 'Saya mudah marah', '97de849a-4163-43e3-96f6-8a320f8fb018', 1, NULL, '2026-11-19 03:49:45.719834'
            ), (
                382, 'Saya lambat dalam membuat keputusan', '97de849a-4163-43e3-96f6-8a320f8fb018', 0, NULL, '2026-11-19 03:49:45.721056'
            ), (
                383, 'Saya suka mengerjakan beberapa tugas pada saat yang bersamaan', '9c04ba82-814b-4c4c-8040-d54711cc189e', 1, NULL, '2026-11-19 03:49:45.723562'
            ), (
                384, 'Bila berada dalam satu kelompok, saya suka berdiam diri', '9c04ba82-814b-4c4c-8040-d54711cc189e', 0, NULL, '2026-11-19 03:49:45.724761'
            ), (
                385, 'Saya senang sekali bila diundang', '60746cb2-8968-4cb4-a52d-bbdf0ab4d47f', 1, NULL, '2026-11-19 03:49:45.727228'
            ), (
                386, 'Saya ingin melakukan sesuatu lebih baik dari orang lain', '60746cb2-8968-4cb4-a52d-bbdf0ab4d47f', 0, NULL, '2026-11-19 03:49:45.728538'
            ), (
                387, 'Saya suka menjalin hubungan pribadi yang akrab', 'bd3368ba-73cf-4fb5-a38a-35428c548301', 1, NULL, '2026-11-19 03:49:45.731007'
            ), (
                388, 'Saya suka memberikan nasehat pada orang lain', 'bd3368ba-73cf-4fb5-a38a-35428c548301', 0, NULL, '2026-11-19 03:49:45.732388'
            ), (
                389, 'Saya suka melakukan hal-hal baru dan berbeda', '9c2614ab-0df0-49a4-b71a-a39a2a3bb86f', 1, NULL, '2026-11-19 03:49:45.735189'
            ), (
                390, 'Saya suka menceritakan bagaimana saya berhasil dalam melakukan sesuatu', '9c2614ab-0df0-49a4-b71a-a39a2a3bb86f', 0, NULL, '2026-11-19 03:49:45.736465'
            ), (
                391, 'Apabila pendapat saya benar, saya suka mempertahankannya', '38be7d78-a364-41db-9b92-aec59b142162', 1, NULL, '2026-11-19 03:49:45.740297'
            ), (
                392, 'Saya ingin menjadi bagian dalam kelompok', '38be7d78-a364-41db-9b92-aec59b142162', 0, NULL, '2026-11-19 03:49:45.742564'
            ), (
                393, 'Saya tidak mau berbeda dari orang lain', '9b2f3999-f0db-4d21-a8ca-399cb48ad763', 1, NULL, '2026-11-19 03:49:45.745334'
            ), (
                394, 'Saya berusaha akrab dengan orang lain', '9b2f3999-f0db-4d21-a8ca-399cb48ad763', 0, NULL, '2026-11-19 03:49:45.746769'
            ), (
                395, 'Saya senang diberitahu bagaimana melakukan suatu pekerjaan', '5d17004b-96d7-482f-be61-e4ae47e4b78f', 1, NULL, '2026-11-19 03:49:45.749549'
            ), (
                396, 'Saya mudah bosan', '5d17004b-96d7-482f-be61-e4ae47e4b78f', 0, NULL, '2026-11-19 03:49:45.750912'
            ), (
                397, 'Saya bekerja keras', 'e8ab4f0e-80e9-4179-988c-34aa8982bc78', 1, NULL, '2026-11-19 03:49:45.755025'
            ), (
                398, 'Saya banyak berpikir dan membuat rencana', 'e8ab4f0e-80e9-4179-988c-34aa8982bc78', 0, NULL, '2026-11-19 03:49:45.756374'
            ), (
                399, 'Saya memimpin kelompok', '85c9e013-e47c-4169-8e85-5abe65604990', 1, NULL, '2026-11-19 03:49:45.758895'
            ), (
                400, 'Detail(hal-hal kecil) menarik buat saya', '85c9e013-e47c-4169-8e85-5abe65604990', 0, NULL, '2026-11-19 03:49:45.760066'
            ), (
                401, 'Saya membuat keputusan dengan mudah dan cepat', '331b73db-612a-4e54-a0f6-e6ede3f5d39d', 1, NULL, '2026-11-19 03:49:45.762501'
            ), (
                402, 'Saya menyimpan barang-barang dengan rapih dan teratur', '331b73db-612a-4e54-a0f6-e6ede3f5d39d', 0, NULL, '2026-11-19 03:49:45.763781'
            ), (
                403, 'Saya membuat keputusan dengan mudah dan cepat', 'a9c2cf77-04b1-4b51-a3b7-9c8bcb8e50aa', 1, NULL, '2026-11-19 03:49:45.766554'
            ), (
                404, 'Saya jarang marah dan sedih', 'a9c2cf77-04b1-4b51-a3b7-9c8bcb8e50aa', 0, NULL, '2026-11-19 03:49:45.767797'
            ), (
                405, 'Saya ingin menjadi bagian dalam kelompok', '94a71909-14a5-4688-9adb-9cb720b6815d', 1, NULL, '2026-11-19 03:49:45.770484'
            ), (
                406, 'Saya ingin melakukan hanya satu pekerjaan dalam satu waktu', '94a71909-14a5-4688-9adb-9cb720b6815d', 0, NULL, '2026-11-19 03:49:45.771694'
            ), (
                407, 'Saya berusaha berteman secara akrab', '82292898-7f36-4ac1-90e7-194d4a4896fa', 1, NULL, '2026-11-19 03:49:45.774358'
            ), (
                408, 'Saya berusaha sangat keras untuk menjadi yang terbaik', '82292898-7f36-4ac1-90e7-194d4a4896fa', 0, NULL, '2026-11-19 03:49:45.775694'
            ), (
                409, 'Saya suka gaya terbaru dalam hal pakaian dan mobil', 'c201b2e0-bdb4-4958-8064-96a219b25b67', 1, NULL, '2026-11-19 03:49:45.778256'
            ), (
                410, 'Saya suka bertanggung jawab atas orang lain', 'c201b2e0-bdb4-4958-8064-96a219b25b67', 0, NULL, '2026-11-19 03:49:45.779552'
            ), (
                411, 'Saya senang berdebat', '0b9ef0ff-167f-45a0-b00d-0a79789f9880', 1, NULL, '2026-11-19 03:49:45.782089'
            ), (
                412, 'Saya senang mendapat perhatian', '0b9ef0ff-167f-45a0-b00d-0a79789f9880', 0, NULL, '2026-11-19 03:49:45.783371'
            ), (
                413, 'Saya suka menyenangkan orang yang menjadi atasan saya', '6b4f432a-c665-45c0-8b7a-ea7819f67ebd', 1, NULL, '2026-11-19 03:49:45.786005'
            ), (
                414, 'Saya tertarik untuk menjadi bagian dalam kelompok', '6b4f432a-c665-45c0-8b7a-ea7819f67ebd', 0, NULL, '2026-11-19 03:49:45.787293'
            ), (
                415, 'Saya suka mengikuti peraturan dengan hati-hati', '6e41e750-4b48-4133-8323-eca4193e1a14', 1, NULL, '2026-11-19 03:49:45.789773'
            ), (
                416, 'Saya suka orang lain mengenal saya dengan baik', '6e41e750-4b48-4133-8323-eca4193e1a14', 0, NULL, '2026-11-19 03:49:45.790982'
            ), (
                417, 'Saya berusaha keras sekali', '8b6fb1f1-7984-4e1d-a229-9983e9ef3dfd', 1, NULL, '2026-11-19 03:49:45.794707'
            ), (
                418, 'Saya sangat marah', '8b6fb1f1-7984-4e1d-a229-9983e9ef3dfd', 0, NULL, '2026-11-19 03:49:45.795877'
            ), (
                419, 'Orang lain berpendapat bahwa saya pemimpin yang baik', 'c4914c96-a870-4ddd-a44a-beae5dbbd0f5', 1, NULL, '2026-11-19 03:49:45.798294'
            ), (
                420, 'Saya berpikir hati-hati dan lama', 'c4914c96-a870-4ddd-a44a-beae5dbbd0f5', 0, NULL, '2026-11-19 03:49:45.799456'
            ), (
                421, 'Saya sering memanfaatkan kesempatan', '8d4c9b7f-0747-46fa-a828-78f863da3edf', 1, NULL, '2026-11-19 03:49:45.801832'
            ), (
                422, 'Saya suka cerewet mengenai hal-hal yang kecil', '8d4c9b7f-0747-46fa-a828-78f863da3edf', 0, NULL, '2026-11-19 03:49:45.803178'
            ), (
                423, 'Orang lain berpendapat bahwa saya bekerja cepat', 'd7995090-9308-4291-bf18-78517dfe3758', 1, NULL, '2026-11-19 03:49:45.805767'
            ), (
                424, 'Orang lain berpendapat bahwa saya menyimpan segala sesuatu secara teratur dan rapi', 'd7995090-9308-4291-bf18-78517dfe3758', 0, NULL, '2026-11-19 03:49:45.807020'
            ), (
                425, 'Saya meenyukai permainan dan olah raga', '2056c07f-10f4-4eda-98cb-6fea2e47b9c3', 1, NULL, '2026-11-19 03:49:45.809545'
            ), (
                426, 'Saya sangat menyenangkan', '2056c07f-10f4-4eda-98cb-6fea2e47b9c3', 0, NULL, '2026-11-19 03:49:45.810754'
            ), (
                427, 'Saya senang bila orang lain bersikap akrab dan ramah', 'bb6f0077-ebdb-414e-884a-e18751333d76', 1, NULL, '2026-11-19 03:49:45.813264'
            ), (
                428, 'Saya selalu berusaha menyelesaikan yang telah saya mulai', 'bb6f0077-ebdb-414e-884a-e18751333d76', 0, NULL, '2026-11-19 03:49:45.814447'
            ), (
                429, 'Saya suka bereksperimen dan mencoba hal-hal baru', 'fb72a784-3faf-4fdc-b0c8-1206c9c94a0f', 1, NULL, '2026-11-19 03:49:45.817016'
            ), (
                430, 'saya suka melaksanakan pekerjaan sulit dengan baik', 'fb72a784-3faf-4fdc-b0c8-1206c9c94a0f', 0, NULL, '2026-11-19 03:49:45.818253'
            ), (
                431, 'Saya suka diperlakukan secara adil', '7706b48e-6927-4c36-97b2-fd8a9a4c9d05', 1, NULL, '2026-11-19 03:49:45.820892'
            ), (
                432, 'Saya suka memberitahu orang lain cara mengerjakan sesuatu', '7706b48e-6927-4c36-97b2-fd8a9a4c9d05', 0, NULL, '2026-11-19 03:49:45.822204'
            ), (
                433, 'Saya melakukan hal-hal yang diharapkan dari saya', 'e6379842-1781-4611-a2d0-35c64a2a087d', 1, NULL, '2026-11-19 03:49:45.824803'
            ), (
                434, 'Saya suka mendapat peratian', 'e6379842-1781-4611-a2d0-35c64a2a087d', 0, NULL, '2026-11-19 03:49:45.826069'
            ), (
                435, 'Saya suka petunjuk-petunjuk terperinci untuk melaksanakan sautu tugas', 'a892b027-c387-41ad-bf25-b40c6cf2b925', 1, NULL, '2026-11-19 03:49:45.828483'
            ), (
                436, 'Sayang senang berada bersama orang lain', 'a892b027-c387-41ad-bf25-b40c6cf2b925', 0, NULL, '2026-11-19 03:49:45.829673'
            ), (
                437, 'Saya selalu berusaha melakukan pekerjaan secara sempurna', '598efbfa-f4d5-4c62-9fa0-3f8fcb64d703', 1, NULL, '2026-11-19 03:49:45.833474'
            ), (
                438, 'Orang mengatakan bahwa saya hampir tidak pernah lelah', '598efbfa-f4d5-4c62-9fa0-3f8fcb64d703', 0, NULL, '2026-11-19 03:49:45.834729'
            ), (
                439, 'Saya tipe seorang pemimpin', 'ecf9bc12-7312-4ff1-93f0-69efe78f9ad2', 1, NULL, '2026-11-19 03:49:45.837406'
            ), (
                440, 'Saya mudah berteman', 'ecf9bc12-7312-4ff1-93f0-69efe78f9ad2', 0, NULL, '2026-11-19 03:49:45.838627'
            ), (
                441, 'Saya memanfaatkan kesempatan', 'c7a62e81-d946-4692-b720-ac9b357be6e6', 1, NULL, '2026-11-19 03:49:45.841083'
            ), (
                442, 'Saya banyak sekali berpikir', 'c7a62e81-d946-4692-b720-ac9b357be6e6', 0, NULL, '2026-11-19 03:49:45.842286'
            ), (
                443, 'Saya bekerja dengan tempo yang cepat dan mantap', '545dce6f-3087-474c-9f9b-9a0e965e835f', 1, NULL, '2026-11-19 03:49:45.844768'
            ), (
                444, 'Saya senang menangani pekerjaan detail', '545dce6f-3087-474c-9f9b-9a0e965e835f', 0, NULL, '2026-11-19 03:49:45.846046'
            ), (
                445, 'Saya memiliki banyak tenaga untuk permainan dan olah raga', 'f8c4a0c2-56e0-4e2f-abb0-124ed8411be0', 1, NULL, '2026-11-19 03:49:45.848425'
            ), (
                446, 'Saya menyimpan segala sesuatu secara rapi dan teratur', 'f8c4a0c2-56e0-4e2f-abb0-124ed8411be0', 0, NULL, '2026-11-19 03:49:45.849610'
            ), (
                447, 'Saya bergaul dengan semua orang', 'd2d53982-11f2-4511-815c-f67afd54d42c', 1, NULL, '2026-11-19 03:49:45.852045'
            ), (
                448, 'Saya berwatak tenang', 'd2d53982-11f2-4511-815c-f67afd54d42c', 0, NULL, '2026-11-19 03:49:45.853248'
            ), (
                449, 'saya ingin bertemu orang-orang baru dan melakukan hal-hal baru', '87eab9b0-13dc-4e74-8923-4b894fe2ee01', 1, NULL, '2026-11-19 03:49:45.855713'
            ), (
                450, 'Saya selalu ingin  menyelesaikan pekerjaan yang telah saya mulai', '87eab9b0-13dc-4e74-8923-4b894fe2ee01', 0, NULL, '2026-11-19 03:49:45.856863'
            ), (
                451, 'Saya biasanya suka mempertahankan keyakinan saya', '4f3ddae3-8f34-4d4a-8eb2-eeb7e45987d6', 1, NULL, '2026-11-19 03:49:45.859428'
            ), (
                452, 'Saya biasanya suka bekerja keras', '4f3ddae3-8f34-4d4a-8eb2-eeb7e45987d6', 0, NULL, '2026-11-19 03:49:45.860646'
            ), (
                453, 'Saya menyukai saran-saran dari orang-orang yang saya kagumi', '21eda41c-b47d-48ff-b8ba-652a8c89bac0', 1, NULL, '2026-11-19 03:49:45.863207'
            ), (
                454, 'Saya suka bertanggung jawab terhadap orang lain', '21eda41c-b47d-48ff-b8ba-652a8c89bac0', 0, NULL, '2026-11-19 03:49:45.864410'
            ), (
                455, 'Saya membiarkan orang lain mempengaruhi diri saya secara kuat', 'c2f681bc-541f-4b73-a338-3e907913bde9', 1, NULL, '2026-11-19 03:49:45.866835'
            ), (
                456, 'Saya suka mendapat banyak perhatian', 'c2f681bc-541f-4b73-a338-3e907913bde9', 0, NULL, '2026-11-19 03:49:45.868086'
            ), (
                457, 'Saya biasanya bekerja keras sekali', 'ca88a2fa-08c0-4a2b-9c01-ca9b205b431f', 1, NULL, '2026-11-19 03:49:45.871827'
            ), (
                458, 'Saya biasanya bekerja cepat', 'ca88a2fa-08c0-4a2b-9c01-ca9b205b431f', 0, NULL, '2026-11-19 03:49:45.873081'
            ), (
                459, 'Apabila saya berbicara, kelompok menyimak', 'c0e41d60-0e59-4260-9e04-618f133f70b8', 1, NULL, '2026-11-19 03:49:45.875674'
            ), (
                460, 'Saya terampil menggunakan peralatan', 'c0e41d60-0e59-4260-9e04-618f133f70b8', 0, NULL, '2026-11-19 03:49:45.876852'
            ), (
                461, 'Saya lambat dalam berteman', 'd6c4de23-3a7c-4eb4-b8ae-066c1cd0c5d3', 1, NULL, '2026-11-19 03:49:45.879416'
            ), (
                462, 'Saya lambat dalam mengambil keputusan', 'd6c4de23-3a7c-4eb4-b8ae-066c1cd0c5d3', 0, NULL, '2026-11-19 03:49:45.880697'
            ), (
                463, 'Saya biasanya makan dengan cepat', 'e14de3a3-4485-4433-ab35-52ba01eb8301', 1, NULL, '2026-11-19 03:49:45.883093'
            ), (
                464, 'Saya senang membaca', 'e14de3a3-4485-4433-ab35-52ba01eb8301', 0, NULL, '2026-11-19 03:49:45.884294'
            ), (
                465, 'Saya menyukai pekerjaan yang membuat saya banyak bergerak', '8cb18ebd-7b41-47ad-82f4-177ea4a0a627', 1, NULL, '2026-11-19 03:49:45.886696'
            ), (
                466, 'Saya menyukai pekerjaan yang harus saya kerjakan secara hati-hati', '8cb18ebd-7b41-47ad-82f4-177ea4a0a627', 0, NULL, '2026-11-19 03:49:45.887897'
            ), (
                467, 'Saya berteman dengan sebanyak mungkin orang', '3c6d8d41-0df8-4805-89d2-bdfe419af507', 1, NULL, '2026-11-19 03:49:45.890410'
            ), (
                468, 'Saya dapat menemukan  sesuatu yang telah saya sisihkan', '3c6d8d41-0df8-4805-89d2-bdfe419af507', 0, NULL, '2026-11-19 03:49:45.891762'
            ), (
                469, 'Saya merencana jauh di muka', 'b103a473-cb0b-4995-a14c-cf8a246a5a65', 1, NULL, '2026-11-19 03:49:45.894329'
            ), (
                470, 'Saya selalu menyenangkan', 'b103a473-cb0b-4995-a14c-cf8a246a5a65', 0, NULL, '2026-11-19 03:49:45.895753'
            ), (
                471, 'Saya sangat bangga akan nama baik saya', '551fb8e0-0861-4558-baa1-4c52120c87e6', 1, NULL, '2026-11-19 03:49:45.898384'
            ), (
                472, 'Saya tetap menangani suatu permasalahan sampai terpecahkan', '551fb8e0-0861-4558-baa1-4c52120c87e6', 0, NULL, '2026-11-19 03:49:45.899869'
            ), (
                473, 'Saya suka  menyenangkan orang-orang yang saya kagumi', '7bc8a387-5e8c-4a40-9a6f-23fe040e2475', 1, NULL, '2026-11-19 03:49:45.902613'
            ), (
                474, 'Saya ingin berhasil', '7bc8a387-5e8c-4a40-9a6f-23fe040e2475', 0, NULL, '2026-11-19 03:49:45.903876'
            ), (
                475, 'Saya suka orang-orang lain membuat keputusan-keputusan untuk kelompok', '31bf53f8-d5e6-4528-9d55-13a1e2cf15bc', 1, NULL, '2026-11-19 03:49:45.907813'
            ), (
                476, 'Saya suka membuat keputusan-keputusan untuk kelompok', '31bf53f8-d5e6-4528-9d55-13a1e2cf15bc', 0, NULL, '2026-11-19 03:49:45.909187'
            ), (
                477, 'Saya selalu berusaha sangat keras', 'ff798383-99fa-4ebf-bb79-97e0d903b58d', 1, NULL, '2026-11-19 03:49:45.913055'
            ), (
                478, 'Saya membuat keputusan secara mudah dan cepat', 'ff798383-99fa-4ebf-bb79-97e0d903b58d', 0, NULL, '2026-11-19 03:49:45.914403'
            ), (
                479, 'Kelompok biasanya melaksanakan keinginan saya', '78a2ab12-381c-4b30-baa8-13df583c152d', 1, NULL, '2026-11-19 03:49:45.916825'
            ), (
                480, 'Saya biasa tergesa-gesa', '78a2ab12-381c-4b30-baa8-13df583c152d', 0, NULL, '2026-11-19 03:49:45.918147'
            ), (
                481, 'Saya sering merasa lelah', '48cd5f3b-0d8d-40dc-9915-e4cd0299c8ee', 1, NULL, '2026-11-19 03:49:45.920730'
            ), (
                482, 'Saya lambat dalam membuat keputusan', '48cd5f3b-0d8d-40dc-9915-e4cd0299c8ee', 0, NULL, '2026-11-19 03:49:45.921940'
            ), (
                483, 'saya bekerja cepat', '43a72502-1e65-47cb-8bcc-34147445a2bd', 1, NULL, '2026-11-19 03:49:45.924464'
            ), (
                484, 'Saya mudah berteman', '43a72502-1e65-47cb-8bcc-34147445a2bd', 0, NULL, '2026-11-19 03:49:45.925720'
            ), (
                485, 'Saya biasanya bersemangat atau bergairah', '92184f6c-2d53-4c53-aa0e-8ad3c6ac3776', 1, NULL, '2026-11-19 03:49:45.928137'
            ), (
                486, 'Saya menggunakan banyak waktu untuk berpikir', '92184f6c-2d53-4c53-aa0e-8ad3c6ac3776', 0, NULL, '2026-11-19 03:49:45.929416'
            ), (
                487, 'Saya sangat ramah terhadap orang lain', 'bf139e45-f05f-4898-a9ee-b6841a79f1fb', 1, NULL, '2026-11-19 03:49:45.932388'
            ), (
                488, 'Saya menyukai pekerjaan yang menuntut ketelitian', 'bf139e45-f05f-4898-a9ee-b6841a79f1fb', 0, NULL, '2026-11-19 03:49:45.933686'
            ), (
                489, 'Saya banyak berpikir dan merencana', 'e05e10d4-3f9c-4827-9d53-84c262764f3c', 1, NULL, '2026-11-19 03:49:45.936343'
            ), (
                490, 'Saya menyimpan segala sesuatu pada tempatnya', 'e05e10d4-3f9c-4827-9d53-84c262764f3c', 0, NULL, '2026-11-19 03:49:45.937576'
            ), (
                491, 'Saya menyukai pekerjaan yang menuntut hal-hal yang memadai', '33c530f2-b325-47c7-ae55-02e2799fd6a5', 1, NULL, '2026-11-19 03:49:45.939915'
            ), (
                492, 'Saya tidak cepat marah', '33c530f2-b325-47c7-ae55-02e2799fd6a5', 0, NULL, '2026-11-19 03:49:45.941211'
            ), (
                493, 'Saya suka mengikuti orang-orang yang saya kagumi', '207d4442-e6aa-424f-9cff-2f13e310f37d', 1, NULL, '2026-11-19 03:49:45.943783'
            ), (
                494, 'Saya selalu menyelesaikan pekerjaan yang telah saya mulai', '207d4442-e6aa-424f-9cff-2f13e310f37d', 0, NULL, '2026-11-19 03:49:45.944934'
            ), (
                495, 'Saya menyukai petunjuk-petunjuk yang jelas', 'd025daa6-dcf5-4580-a027-b965a6ba4756', 1, NULL, '2026-11-19 03:49:45.947491'
            ), (
                496, 'Saya suka bekerja keras', 'd025daa6-dcf5-4580-a027-b965a6ba4756', 0, NULL, '2026-11-19 03:49:45.948785'
            ), (
                497, 'Saya mengejar hal-hal yang menjadi keinginan saya', 'abced56d-fc0b-4248-84e6-cf579f8c1d12', 1, NULL, '2026-11-19 03:49:45.952540'
            ), (
                498, 'Saya seorang pemimpin yang baik', 'abced56d-fc0b-4248-84e6-cf579f8c1d12', 0, NULL, '2026-11-19 03:49:45.953790'
            ), (
                499, 'Saya membuat orang lain bekerja keras', 'd21a4743-ed73-4800-8311-f392d6e6a113', 1, NULL, '2026-11-19 03:49:45.956250'
            ), (
                500, 'Saya suka bersenang-senang', 'd21a4743-ed73-4800-8311-f392d6e6a113', 0, NULL, '2026-11-19 03:49:45.957527'
            ), (
                501, 'Saya membuat keputusan dengan cepat', 'fa4088dd-64b7-4991-8834-d13463988fa3', 1, NULL, '2026-11-19 03:49:45.959973'
            ), (
                502, 'Saya berbicara cepat', 'fa4088dd-64b7-4991-8834-d13463988fa3', 0, NULL, '2026-11-19 03:49:45.961141'
            ), (
                503, 'Saya biasanya bekerja secara tergesa-gesa', '6f77220b-3bac-46ae-91c4-bd423c6da558', 1, NULL, '2026-11-19 03:49:45.963697'
            ), (
                504, 'Saya berolahraga secara teratur', '6f77220b-3bac-46ae-91c4-bd423c6da558', 0, NULL, '2026-11-19 03:49:45.964866'
            ), (
                505, 'Saya tidak suka betemu orang-orang lain', '2f26a5c5-a091-462a-ac3a-e175faf9a22c', 1, NULL, '2026-11-19 03:49:45.967255'
            ), (
                506, 'Saya cepat lelah', '2f26a5c5-a091-462a-ac3a-e175faf9a22c', 0, NULL, '2026-11-19 03:49:45.968424'
            ), (
                507, 'Saya berteman dengan banyak orang sekali', 'e3598a77-99b0-4d2f-88ac-2c64814e673e', 1, NULL, '2026-11-19 03:49:45.970791'
            ), (
                508, 'Saya menggunakan banyak waktu untuk berpikir', 'e3598a77-99b0-4d2f-88ac-2c64814e673e', 0, NULL, '2026-11-19 03:49:45.971952'
            ), (
                509, 'Saya suka bekerja dengan teori', '87104f53-b907-4f17-9945-bb617ca6cf7e', 1, NULL, '2026-11-19 03:49:45.974479'
            ), (
                510, 'Saya suka melaksanakan pekerjaan detail', '87104f53-b907-4f17-9945-bb617ca6cf7e', 0, NULL, '2026-11-19 03:49:45.975732'
            ), (
                511, 'Saya suka melaksanakan pekerjaan detail', '76894a3a-ea08-4159-86e4-12edcf70b87c', 1, NULL, '2026-11-19 03:49:45.978161'
            ), (
                512, 'Saya suka mengatur pekerjaan saya', '76894a3a-ea08-4159-86e4-12edcf70b87c', 0, NULL, '2026-11-19 03:49:45.979440'
            ), (
                513, 'Saya meletakan segala sesuatu pada tempatnya', 'eb99cc1a-bc98-4964-b0ac-7924fb12beee', 1, NULL, '2026-11-19 03:49:45.982381'
            ), (
                514, 'Saya selalu menyenangkan', 'eb99cc1a-bc98-4964-b0ac-7924fb12beee', 0, NULL, '2026-11-19 03:49:45.983686'
            ), (
                515, 'Saya senang diberitahu hal-hal yang harus saya kerjakan', '786804e5-0a08-4159-967c-137027a2fb42', 1, NULL, '2026-11-19 03:49:45.986229'
            ), (
                516, 'Saya harus menyelesaikan apa yang telah saya mulai', '786804e5-0a08-4159-967c-137027a2fb42', 0, NULL, '2026-11-19 03:49:45.987472'
            ), (
                517, '', 'eb1767b5-4dbe-4cbc-9bab-8037ffcb55f0', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/o1.png', '2026-11-19 03:52:37.407883'
            ), (
                518, '', 'eb1767b5-4dbe-4cbc-9bab-8037ffcb55f0', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/o2.png', '2026-11-19 03:52:37.409457'
            ), (
                519, '', 'eb1767b5-4dbe-4cbc-9bab-8037ffcb55f0', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/o3.png', '2026-11-19 03:52:37.411195'
            ), (
                520, '', 'eb1767b5-4dbe-4cbc-9bab-8037ffcb55f0', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/o4.png', '2026-11-19 03:52:37.412791'
            ), (
                521, '', 'eb1767b5-4dbe-4cbc-9bab-8037ffcb55f0', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/o5.png', '2026-11-19 03:52:37.414323'
            ), (
                522, '', '6a7bef0c-4dc7-4f98-9679-b0fcbde966bc', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/a1.png', '2026-11-19 03:52:37.417222'
            ), (
                523, '', '6a7bef0c-4dc7-4f98-9679-b0fcbde966bc', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/b1.png', '2026-11-19 03:52:37.418638'
            ), (
                524, '', '6a7bef0c-4dc7-4f98-9679-b0fcbde966bc', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/c1.png', '2026-11-19 03:52:37.420232'
            ), (
                525, '', '6a7bef0c-4dc7-4f98-9679-b0fcbde966bc', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/d1.png', '2026-11-19 03:52:37.422725'
            ), (
                526, '', '6a7bef0c-4dc7-4f98-9679-b0fcbde966bc', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/e1.png', '2026-11-19 03:52:37.424196'
            ), (
                527, '', '5274a7c1-623c-46bc-8121-cab062a53558', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/a2.png', '2026-11-19 03:52:37.427114'
            ), (
                528, '', '5274a7c1-623c-46bc-8121-cab062a53558', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/b2.png', '2026-11-19 03:52:37.428498'
            ), (
                529, '', '5274a7c1-623c-46bc-8121-cab062a53558', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/c2.png', '2026-11-19 03:52:37.429837'
            ), (
                530, '', '5274a7c1-623c-46bc-8121-cab062a53558', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/d2.png', '2026-11-19 03:52:37.431178'
            ), (
                531, '', '5274a7c1-623c-46bc-8121-cab062a53558', 0, 'http://localhost:3005/uploads/soal-CIFT/1-page/e2.png', '2026-11-19 03:52:37.432506'
            ), (
                532, '', '2736e913-00fa-4033-b4fe-45df8c356a4c', 0, 'http://localhost:3005/uploads/soal-CIFT/2/a1.png', '2026-11-19 03:52:37.436741'
            ), (
                533, '', '2736e913-00fa-4033-b4fe-45df8c356a4c', 1, 'http://localhost:3005/uploads/soal-CIFT/2/b1.png', '2026-11-19 03:52:37.438067'
            ), (
                534, '', '2736e913-00fa-4033-b4fe-45df8c356a4c', 0, 'http://localhost:3005/uploads/soal-CIFT/2/c1.png', '2026-11-19 03:52:37.439394'
            ), (
                535, '', '2736e913-00fa-4033-b4fe-45df8c356a4c', 0, 'http://localhost:3005/uploads/soal-CIFT/2/d1.png', '2026-11-19 03:52:37.440937'
            ), (
                536, '', '2736e913-00fa-4033-b4fe-45df8c356a4c', 0, 'http://localhost:3005/uploads/soal-CIFT/2/e1.png', '2026-11-19 03:52:37.442365'
            ), (
                537, '', '2736e913-00fa-4033-b4fe-45df8c356a4c', 0, 'http://localhost:3005/uploads/soal-CIFT/2/a1.png', '2026-11-19 03:52:37.443908'
            ), (
                538, '', 'cf98b954-936f-4897-a9b7-6d1120983ab8', 0, 'http://localhost:3005/uploads/soal-CIFT/2/a2.png', '2026-11-19 03:52:37.447531'
            ), (
                539, '', 'cf98b954-936f-4897-a9b7-6d1120983ab8', 0, 'http://localhost:3005/uploads/soal-CIFT/2/b2.png', '2026-11-19 03:52:37.449243'
            ), (
                540, '', 'cf98b954-936f-4897-a9b7-6d1120983ab8', 1, 'http://localhost:3005/uploads/soal-CIFT/2/c2.png', '2026-11-19 03:52:37.450898'
            ), (
                541, '', 'cf98b954-936f-4897-a9b7-6d1120983ab8', 0, 'http://localhost:3005/uploads/soal-CIFT/2/d2.png', '2026-11-19 03:52:37.452416'
            ), (
                542, '', 'cf98b954-936f-4897-a9b7-6d1120983ab8', 0, 'http://localhost:3005/uploads/soal-CIFT/2/e2.png', '2026-11-19 03:52:37.453826'
            ), (
                543, '', 'cf98b954-936f-4897-a9b7-6d1120983ab8', 0, 'http://localhost:3005/uploads/soal-CIFT/2/f2.png', '2026-11-19 03:52:37.455275'
            ), (
                544, '', '56254e94-9ebd-4480-ada5-89cb8829c8fb', 0, 'http://localhost:3005/uploads/soal-CIFT/2/a3.png', '2026-11-19 03:52:37.458026'
            ), (
                545, '', '56254e94-9ebd-4480-ada5-89cb8829c8fb', 1, 'http://localhost:3005/uploads/soal-CIFT/2/b3.png', '2026-11-19 03:52:37.459465'
            ), (
                546, '', '56254e94-9ebd-4480-ada5-89cb8829c8fb', 0, 'http://localhost:3005/uploads/soal-CIFT/2/c3.png', '2026-11-19 03:52:37.460771'
            ), (
                547, '', '56254e94-9ebd-4480-ada5-89cb8829c8fb', 0, 'http://localhost:3005/uploads/soal-CIFT/2/d3.png', '2026-11-19 03:52:37.462320'
            ), (
                548, '', '56254e94-9ebd-4480-ada5-89cb8829c8fb', 0, 'http://localhost:3005/uploads/soal-CIFT/2/e3.png', '2026-11-19 03:52:37.463682'
            ), (
                549, '', '56254e94-9ebd-4480-ada5-89cb8829c8fb', 0, 'http://localhost:3005/uploads/soal-CIFT/2/f3.png', '2026-11-19 03:52:37.464981'
            ), (
                550, '', 'b9665adf-3513-41e5-acaa-792512502e43', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a1.png', '2026-11-19 03:52:37.467671'
            ), (
                551, '', 'b9665adf-3513-41e5-acaa-792512502e43', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/b1.png', '2026-11-19 03:52:37.468965'
            ), (
                552, '', 'b9665adf-3513-41e5-acaa-792512502e43', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c1.png', '2026-11-19 03:52:37.470445'
            ), (
                553, '', 'b9665adf-3513-41e5-acaa-792512502e43', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/d1.png', '2026-11-19 03:52:37.471806'
            ), (
                554, '', 'b9665adf-3513-41e5-acaa-792512502e43', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/e1.png', '2026-11-19 03:52:37.476372'
            ), (
                555, '', 'b9665adf-3513-41e5-acaa-792512502e43', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/f1.png', '2026-11-19 03:52:37.478285'
            ), (
                556, '', 'bb9ebdca-7a9b-4331-9a98-66764d9cfe96', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a2.png', '2026-11-19 03:52:37.481487'
            ), (
                557, '', 'bb9ebdca-7a9b-4331-9a98-66764d9cfe96', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/b2.png', '2026-11-19 03:52:37.483156'
            ), (
                558, '', 'bb9ebdca-7a9b-4331-9a98-66764d9cfe96', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c2.png', '2026-11-19 03:52:37.484708'
            ), (
                559, '', 'bb9ebdca-7a9b-4331-9a98-66764d9cfe96', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/d2.png', '2026-11-19 03:52:37.486501'
            ), (
                560, '', 'bb9ebdca-7a9b-4331-9a98-66764d9cfe96', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/e2.png', '2026-11-19 03:52:37.488154'
            ), (
                561, '', 'bb9ebdca-7a9b-4331-9a98-66764d9cfe96', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/f2.png', '2026-11-19 03:52:37.489738'
            ), (
                562, '', 'd66d3bc7-585d-401d-8d10-d0de701dab91', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a3.png', '2026-11-19 03:52:37.492819'
            ), (
                563, '', 'd66d3bc7-585d-401d-8d10-d0de701dab91', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/b3.png', '2026-11-19 03:52:37.495559'
            ), (
                564, '', 'd66d3bc7-585d-401d-8d10-d0de701dab91', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c3.png', '2026-11-19 03:52:37.497305'
            ), (
                565, '', 'd66d3bc7-585d-401d-8d10-d0de701dab91', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/d3.png', '2026-11-19 03:52:37.498914'
            ), (
                566, '', 'd66d3bc7-585d-401d-8d10-d0de701dab91', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/e3.png', '2026-11-19 03:52:37.500570'
            ), (
                567, '', 'd66d3bc7-585d-401d-8d10-d0de701dab91', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/f3.png', '2026-11-19 03:52:37.502877'
            ), (
                568, '', 'ac56296d-1779-499f-b2f4-20119c9abf6f', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a4.png', '2026-11-19 03:52:37.506201'
            ), (
                569, '', 'ac56296d-1779-499f-b2f4-20119c9abf6f', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/b4.png', '2026-11-19 03:52:37.507793'
            ), (
                570, '', 'ac56296d-1779-499f-b2f4-20119c9abf6f', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c4.png', '2026-11-19 03:52:37.509159'
            ), (
                571, '', 'ac56296d-1779-499f-b2f4-20119c9abf6f', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/d4.png', '2026-11-19 03:52:37.510585'
            ), (
                572, '', 'ac56296d-1779-499f-b2f4-20119c9abf6f', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/e4.png', '2026-11-19 03:52:37.512060'
            ), (
                573, '', 'ac56296d-1779-499f-b2f4-20119c9abf6f', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/f4.png', '2026-11-19 03:52:37.513872'
            ), (
                574, '', '0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a5.png', '2026-11-19 03:52:37.517248'
            ), (
                575, '', '0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/b5.png', '2026-11-19 03:52:37.518685'
            ), (
                576, '', '0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c5.png', '2026-11-19 03:52:37.520025'
            ), (
                577, '', '0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/d5.png', '2026-11-19 03:52:37.522449'
            ), (
                578, '', '0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/e5.png', '2026-11-19 03:52:37.523800'
            ), (
                579, '', '0fe1c24e-cd2c-48e3-bc8a-fcd39c96a74b', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/f5.png', '2026-11-19 03:52:37.525178'
            ), (
                580, '', 'c00679d0-4e67-402f-9bec-0a19e277778e', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/a6.png', '2026-11-19 03:52:37.527928'
            ), (
                581, '', 'c00679d0-4e67-402f-9bec-0a19e277778e', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/b6.png', '2026-11-19 03:52:37.529321'
            ), (
                582, '', 'c00679d0-4e67-402f-9bec-0a19e277778e', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/c6.png', '2026-11-19 03:52:37.530771'
            ), (
                583, '', 'c00679d0-4e67-402f-9bec-0a19e277778e', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/d6.png', '2026-11-19 03:52:37.532052'
            ), (
                584, '', 'c00679d0-4e67-402f-9bec-0a19e277778e', 0, 'http://localhost:3005/uploads/soal-CIFT/3-page/e6.png', '2026-11-19 03:52:37.533318'
            ), (
                585, '', 'c00679d0-4e67-402f-9bec-0a19e277778e', 1, 'http://localhost:3005/uploads/soal-CIFT/3-page/f6.png', '2026-11-19 03:52:37.534693'
            ), (
                586, '', 'eed97c1e-9802-456f-8f8a-a9228f409ef9', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/a1.png', '2026-11-19 03:52:37.537497'
            ), (
                587, '', 'eed97c1e-9802-456f-8f8a-a9228f409ef9', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/b1.png', '2026-11-19 03:52:37.538775'
            ), (
                588, '', 'eed97c1e-9802-456f-8f8a-a9228f409ef9', 1, 'http://localhost:3005/uploads/soal-CIFT/4-page/c1.png', '2026-11-19 03:52:37.540032'
            ), (
                589, '', 'eed97c1e-9802-456f-8f8a-a9228f409ef9', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/d1.png', '2026-11-19 03:52:37.542222'
            ), (
                590, '', 'eed97c1e-9802-456f-8f8a-a9228f409ef9', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/e1.png', '2026-11-19 03:52:37.543848'
            ), (
                591, '', 'eed97c1e-9802-456f-8f8a-a9228f409ef9', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/f1.png', '2026-11-19 03:52:37.545408'
            ), (
                592, '', '54934ff2-dac4-48f1-9c36-996485d300f0', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/a2.png', '2026-11-19 03:52:37.548338'
            ), (
                593, '', '54934ff2-dac4-48f1-9c36-996485d300f0', 1, 'http://localhost:3005/uploads/soal-CIFT/4-page/b2.png', '2026-11-19 03:52:37.549753'
            ), (
                594, '', '54934ff2-dac4-48f1-9c36-996485d300f0', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/c2.png', '2026-11-19 03:52:37.551273'
            ), (
                595, '', '54934ff2-dac4-48f1-9c36-996485d300f0', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/d2.png', '2026-11-19 03:52:37.552683'
            ), (
                596, '', '54934ff2-dac4-48f1-9c36-996485d300f0', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/e2.png', '2026-11-19 03:52:37.553955'
            ), (
                597, '', '54934ff2-dac4-48f1-9c36-996485d300f0', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/f2.png', '2026-11-19 03:52:37.555262'
            ), (
                598, '', 'dd86abbc-2fb9-47aa-9f43-4fc6514b68d0', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/a3.png', '2026-11-19 03:52:37.558094'
            ), (
                599, '', 'dd86abbc-2fb9-47aa-9f43-4fc6514b68d0', 1, 'http://localhost:3005/uploads/soal-CIFT/4-page/b3.png', '2026-11-19 03:52:37.559480'
            ), (
                600, '', 'dd86abbc-2fb9-47aa-9f43-4fc6514b68d0', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/c3.png', '2026-11-19 03:52:37.560776'
            ), (
                601, '', 'dd86abbc-2fb9-47aa-9f43-4fc6514b68d0', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/d3.png', '2026-11-19 03:52:37.562138'
            ), (
                602, '', 'dd86abbc-2fb9-47aa-9f43-4fc6514b68d0', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/e3.png', '2026-11-19 03:52:37.563517'
            ), (
                603, '', 'dd86abbc-2fb9-47aa-9f43-4fc6514b68d0', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/f3.png', '2026-11-19 03:52:37.564864'
            ), (
                604, '', '932955f6-e8f7-4844-8986-0a621b00d3c6', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/a4.png', '2026-11-19 03:52:37.567506'
            ), (
                605, '', '932955f6-e8f7-4844-8986-0a621b00d3c6', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/b4.png', '2026-11-19 03:52:37.568789'
            ), (
                606, '', '932955f6-e8f7-4844-8986-0a621b00d3c6', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/c4.png', '2026-11-19 03:52:37.570078'
            ), (
                607, '', '932955f6-e8f7-4844-8986-0a621b00d3c6', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/d4.png', '2026-11-19 03:52:37.571433'
            ), (
                608, '', '932955f6-e8f7-4844-8986-0a621b00d3c6', 1, 'http://localhost:3005/uploads/soal-CIFT/4-page/e4.png', '2026-11-19 03:52:37.572769'
            ), (
                609, '', '932955f6-e8f7-4844-8986-0a621b00d3c6', 0, 'http://localhost:3005/uploads/soal-CIFT/4-page/f4.png', '2026-11-19 03:52:37.574058'
            ), (
                610, '', '3e1c620a-0d4d-4b74-9a51-2a4735f041a8', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/a1.png', '2026-11-19 03:52:37.578220'
            ), (
                611, '', '3e1c620a-0d4d-4b74-9a51-2a4735f041a8', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/b1.png', '2026-11-19 03:52:37.579557'
            ), (
                612, '', '3e1c620a-0d4d-4b74-9a51-2a4735f041a8', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/c1.png', '2026-11-19 03:52:37.580833'
            ), (
                613, '', '3e1c620a-0d4d-4b74-9a51-2a4735f041a8', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/d1.png', '2026-11-19 03:52:37.582158'
            ), (
                614, '', '3e1c620a-0d4d-4b74-9a51-2a4735f041a8', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/e1.png', '2026-11-19 03:52:37.583442'
            ), (
                615, '', '6545325b-8b2c-4010-bb3b-28ba7b2c24da', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/a2.png', '2026-11-19 03:52:37.587635'
            ), (
                616, '', '6545325b-8b2c-4010-bb3b-28ba7b2c24da', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/b2.png', '2026-11-19 03:52:37.588961'
            ), (
                617, '', '6545325b-8b2c-4010-bb3b-28ba7b2c24da', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/c2.png', '2026-11-19 03:52:37.590333'
            ), (
                618, '', '6545325b-8b2c-4010-bb3b-28ba7b2c24da', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/d2.png', '2026-11-19 03:52:37.591728'
            ), (
                619, '', '6545325b-8b2c-4010-bb3b-28ba7b2c24da', 0, 'http://localhost:3005/uploads/soal-CIFT/5-page/e2.png', '2026-11-19 03:52:37.593070'
            ), (
                620, '', 'b5c7c885-d9e9-447b-95c6-4e95e26abeda', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/a1.png', '2026-11-19 03:52:37.598148'
            ), (
                621, '', 'b5c7c885-d9e9-447b-95c6-4e95e26abeda', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/b1.png', '2026-11-19 03:52:37.602863'
            ), (
                622, '', 'b5c7c885-d9e9-447b-95c6-4e95e26abeda', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/c1.png', '2026-11-19 03:52:37.604370'
            ), (
                623, '', 'b5c7c885-d9e9-447b-95c6-4e95e26abeda', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/d1.png', '2026-11-19 03:52:37.605751'
            ), (
                624, '', 'b5c7c885-d9e9-447b-95c6-4e95e26abeda', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/e1.png', '2026-11-19 03:52:37.607185'
            ), (
                625, '', 'b1d6217a-6893-45f1-81ea-8f4d01997e55', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/a2.png', '2026-11-19 03:52:37.611208'
            ), (
                626, '', 'b1d6217a-6893-45f1-81ea-8f4d01997e55', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/b2.png', '2026-11-19 03:52:37.612548'
            ), (
                627, '', 'b1d6217a-6893-45f1-81ea-8f4d01997e55', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/c2.png', '2026-11-19 03:52:37.613862'
            ), (
                628, '', 'b1d6217a-6893-45f1-81ea-8f4d01997e55', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/d2.png', '2026-11-19 03:52:37.615236'
            ), (
                629, '', 'b1d6217a-6893-45f1-81ea-8f4d01997e55', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/e2.png', '2026-11-19 03:52:37.616745'
            ), (
                630, '', '34523f54-3827-4b27-8514-cc897ce027a1', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/a3.png', '2026-11-19 03:52:37.619583'
            ), (
                631, '', '34523f54-3827-4b27-8514-cc897ce027a1', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/b3.png', '2026-11-19 03:52:37.620882'
            ), (
                632, '', '34523f54-3827-4b27-8514-cc897ce027a1', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/c3.png', '2026-11-19 03:52:37.622117'
            ), (
                633, '', '34523f54-3827-4b27-8514-cc897ce027a1', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/d3.png', '2026-11-19 03:52:37.623382'
            ), (
                634, '', '34523f54-3827-4b27-8514-cc897ce027a1', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/e3.png', '2026-11-19 03:52:37.624618'
            ), (
                635, '', '68f4965a-ae16-4718-9f16-ef75b327af7b', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/a4.png', '2026-11-19 03:52:37.627230'
            ), (
                636, '', '68f4965a-ae16-4718-9f16-ef75b327af7b', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/b4.png', '2026-11-19 03:52:37.628576'
            ), (
                637, '', '68f4965a-ae16-4718-9f16-ef75b327af7b', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/c4.png', '2026-11-19 03:52:37.629747'
            ), (
                638, '', '68f4965a-ae16-4718-9f16-ef75b327af7b', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/d4.png', '2026-11-19 03:52:37.630968'
            ), (
                639, '', '68f4965a-ae16-4718-9f16-ef75b327af7b', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/e4.png', '2026-11-19 03:52:37.632222'
            ), (
                640, '', 'ed229d61-3efc-4da8-9810-55b2b7b59478', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/a5.png', '2026-11-19 03:52:37.634740'
            ), (
                641, '', 'ed229d61-3efc-4da8-9810-55b2b7b59478', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/b5.png', '2026-11-19 03:52:37.635981'
            ), (
                642, '', 'ed229d61-3efc-4da8-9810-55b2b7b59478', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/c5.png', '2026-11-19 03:52:37.637242'
            ), (
                643, '', 'ed229d61-3efc-4da8-9810-55b2b7b59478', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/d5.png', '2026-11-19 03:52:37.638590'
            ), (
                644, '', 'ed229d61-3efc-4da8-9810-55b2b7b59478', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/e5.png', '2026-11-19 03:52:37.639823'
            ), (
                645, '', 'ba0a62b1-d41e-4b67-81a8-d378a5f90e10', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/a6.png', '2026-11-19 03:52:37.642444'
            ), (
                646, '', 'ba0a62b1-d41e-4b67-81a8-d378a5f90e10', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/b6.png', '2026-11-19 03:52:37.643755'
            ), (
                647, '', 'ba0a62b1-d41e-4b67-81a8-d378a5f90e10', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/c6.png', '2026-11-19 03:52:37.644963'
            ), (
                648, '', 'ba0a62b1-d41e-4b67-81a8-d378a5f90e10', 1, 'http://localhost:3005/uploads/soal-CIFT/6-page/d6.png', '2026-11-19 03:52:37.646197'
            ), (
                649, '', 'ba0a62b1-d41e-4b67-81a8-d378a5f90e10', 0, 'http://localhost:3005/uploads/soal-CIFT/6-page/e6.png', '2026-11-19 03:52:37.647481'
            ), (
                650, '', 'd83cced3-9390-4f7f-87f5-b6d63d849555', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/a1.png', '2026-11-19 03:52:37.650187'
            ), (
                651, '', 'd83cced3-9390-4f7f-87f5-b6d63d849555', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/b1.png', '2026-11-19 03:52:37.651535'
            ), (
                652, '', 'd83cced3-9390-4f7f-87f5-b6d63d849555', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c1.png', '2026-11-19 03:52:37.652831'
            ), (
                653, '', 'd83cced3-9390-4f7f-87f5-b6d63d849555', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/d1.png', '2026-11-19 03:52:37.654054'
            ), (
                654, '', 'd83cced3-9390-4f7f-87f5-b6d63d849555', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/e1.png', '2026-11-19 03:52:37.655323'
            ), (
                655, '', '4be56db4-a2e3-4a89-9f1a-62a86d9f0c0f', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/a2.png', '2026-11-19 03:52:37.657658'
            ), (
                656, '', '4be56db4-a2e3-4a89-9f1a-62a86d9f0c0f', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/b2.png', '2026-11-19 03:52:37.666058'
            ), (
                657, '', '4be56db4-a2e3-4a89-9f1a-62a86d9f0c0f', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c2.png', '2026-11-19 03:52:37.667658'
            ), (
                658, '', '4be56db4-a2e3-4a89-9f1a-62a86d9f0c0f', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/d2.png', '2026-11-19 03:52:37.669174'
            ), (
                659, '', '4be56db4-a2e3-4a89-9f1a-62a86d9f0c0f', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/e2.png', '2026-11-19 03:52:37.670729'
            ), (
                660, '', 'bb197d12-65af-4f08-aad4-9879b07fa598', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/a3.png', '2026-11-19 03:52:37.674295'
            ), (
                661, '', 'bb197d12-65af-4f08-aad4-9879b07fa598', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/b3.png', '2026-11-19 03:52:37.675766'
            ), (
                662, '', 'bb197d12-65af-4f08-aad4-9879b07fa598', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c3.png', '2026-11-19 03:52:37.677112'
            ), (
                663, '', 'bb197d12-65af-4f08-aad4-9879b07fa598', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/d3.png', '2026-11-19 03:52:37.678426'
            ), (
                664, '', 'bb197d12-65af-4f08-aad4-9879b07fa598', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/e3.png', '2026-11-19 03:52:37.679693'
            ), (
                665, '', '8958a582-acb7-4552-b820-6d8f749e5b19', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/a4.png', '2026-11-19 03:52:37.682435'
            ), (
                666, '', '8958a582-acb7-4552-b820-6d8f749e5b19', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/b4.png', '2026-11-19 03:52:37.683798'
            ), (
                667, '', '8958a582-acb7-4552-b820-6d8f749e5b19', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c4.png', '2026-11-19 03:52:37.685069'
            ), (
                668, '', '8958a582-acb7-4552-b820-6d8f749e5b19', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/d4.png', '2026-11-19 03:52:37.686408'
            ), (
                669, '', '8958a582-acb7-4552-b820-6d8f749e5b19', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/e4.png', '2026-11-19 03:52:37.687687'
            ), (
                670, '', 'cf6da2a2-688d-43f7-a0a8-8f88a86f986b', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/a5.png', '2026-11-19 03:52:37.691387'
            ), (
                671, '', 'cf6da2a2-688d-43f7-a0a8-8f88a86f986b', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/b5.png', '2026-11-19 03:52:37.692696'
            ), (
                672, '', 'cf6da2a2-688d-43f7-a0a8-8f88a86f986b', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c5.png', '2026-11-19 03:52:37.693917'
            ), (
                673, '', 'cf6da2a2-688d-43f7-a0a8-8f88a86f986b', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/d5.png', '2026-11-19 03:52:37.695130'
            ), (
                674, '', 'cf6da2a2-688d-43f7-a0a8-8f88a86f986b', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/e5.png', '2026-11-19 03:52:37.696427'
            ), (
                675, '', '5c289674-69e0-4feb-a177-1f8611939878', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/a6.png', '2026-11-19 03:52:37.698927'
            ), (
                676, '', '5c289674-69e0-4feb-a177-1f8611939878', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/b6.png', '2026-11-19 03:52:37.700432'
            ), (
                677, '', '5c289674-69e0-4feb-a177-1f8611939878', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/c6.png', '2026-11-19 03:52:37.702043'
            ), (
                678, '', '5c289674-69e0-4feb-a177-1f8611939878', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/d6.png', '2026-11-19 03:52:37.703392'
            ), (
                679, '', '5c289674-69e0-4feb-a177-1f8611939878', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/e6.png', '2026-11-19 03:52:37.704614'
            ), (
                680, '', 'e0725030-d7d3-4ae9-90a9-52ce69173f7a', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/a7.png', '2026-11-19 03:52:37.707307'
            ), (
                681, '', 'e0725030-d7d3-4ae9-90a9-52ce69173f7a', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/b7.png', '2026-11-19 03:52:37.708766'
            ), (
                682, '', 'e0725030-d7d3-4ae9-90a9-52ce69173f7a', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/c7.png', '2026-11-19 03:52:37.710035'
            ), (
                683, '', 'e0725030-d7d3-4ae9-90a9-52ce69173f7a', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/d7.png', '2026-11-19 03:52:37.711397'
            ), (
                684, '', 'e0725030-d7d3-4ae9-90a9-52ce69173f7a', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/e7.png', '2026-11-19 03:52:37.712719'
            ), (
                685, '', 'daf2ec0c-2211-409b-a4fa-db5474195ee1', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/a8.png', '2026-11-19 03:52:37.715291'
            ), (
                686, '', 'daf2ec0c-2211-409b-a4fa-db5474195ee1', 1, 'http://localhost:3005/uploads/soal-CIFT/7-page/b8.png', '2026-11-19 03:52:37.716600'
            ), (
                687, '', 'daf2ec0c-2211-409b-a4fa-db5474195ee1', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/c8.png', '2026-11-19 03:52:37.717847'
            ), (
                688, '', 'daf2ec0c-2211-409b-a4fa-db5474195ee1', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/d8.png', '2026-11-19 03:52:37.719184'
            ), (
                689, '', 'daf2ec0c-2211-409b-a4fa-db5474195ee1', 0, 'http://localhost:3005/uploads/soal-CIFT/7-page/e8.png', '2026-11-19 03:52:37.720427'
            ), (
                690, '', '0bc28a26-9502-4dbc-abd9-c0cd1a4c2648', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/a1.png', '2026-11-19 03:52:37.725725'
            ), (
                691, '', '0bc28a26-9502-4dbc-abd9-c0cd1a4c2648', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/b1.png', '2026-11-19 03:52:37.727373'
            ), (
                692, '', '0bc28a26-9502-4dbc-abd9-c0cd1a4c2648', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/c1.png', '2026-11-19 03:52:37.728866'
            ), (
                693, '', '0bc28a26-9502-4dbc-abd9-c0cd1a4c2648', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/d1.png', '2026-11-19 03:52:37.730563'
            ), (
                694, '', '0bc28a26-9502-4dbc-abd9-c0cd1a4c2648', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/e1.png', '2026-11-19 03:52:37.732143'
            ), (
                695, '', '0bc28a26-9502-4dbc-abd9-c0cd1a4c2648', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/f1.png', '2026-11-19 03:52:37.733718'
            ), (
                696, '', 'dd7351da-2a2a-4d99-b9f2-fa0d1651f483', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/a2.png', '2026-11-19 03:52:37.736611'
            ), (
                697, '', 'dd7351da-2a2a-4d99-b9f2-fa0d1651f483', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/b2.png', '2026-11-19 03:52:37.738046'
            ), (
                698, '', 'dd7351da-2a2a-4d99-b9f2-fa0d1651f483', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/c2.png', '2026-11-19 03:52:37.739440'
            ), (
                699, '', 'dd7351da-2a2a-4d99-b9f2-fa0d1651f483', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/d2.png', '2026-11-19 03:52:37.740755'
            ), (
                700, '', 'dd7351da-2a2a-4d99-b9f2-fa0d1651f483', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/e2.png', '2026-11-19 03:52:37.742123'
            ), (
                701, '', 'dd7351da-2a2a-4d99-b9f2-fa0d1651f483', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/f2.png', '2026-11-19 03:52:37.743365'
            ), (
                702, '', '9b9226f8-7163-401d-8223-6e67d6b91d8f', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/a3.png', '2026-11-19 03:52:37.745980'
            ), (
                703, '', '9b9226f8-7163-401d-8223-6e67d6b91d8f', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/b3.png', '2026-11-19 03:52:37.747303'
            ), (
                704, '', '9b9226f8-7163-401d-8223-6e67d6b91d8f', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/c3.png', '2026-11-19 03:52:37.748668'
            ), (
                705, '', '9b9226f8-7163-401d-8223-6e67d6b91d8f', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/d3.png', '2026-11-19 03:52:37.749896'
            ), (
                706, '', '9b9226f8-7163-401d-8223-6e67d6b91d8f', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/e3.png', '2026-11-19 03:52:37.751144'
            ), (
                707, '', '9b9226f8-7163-401d-8223-6e67d6b91d8f', 0, 'http://localhost:3005/uploads/soal-CIFT/8-page/f3.png', '2026-11-19 03:52:37.752375'
            ), (
                708, '', '8f70e777-08b8-4ea6-9df7-c63a0daacdef', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/a1.png', '2026-11-19 03:52:37.756745'
            ), (
                709, '', '8f70e777-08b8-4ea6-9df7-c63a0daacdef', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/b1.png', '2026-11-19 03:52:37.758048'
            ), (
                710, '', '8f70e777-08b8-4ea6-9df7-c63a0daacdef', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/c1.png', '2026-11-19 03:52:37.759516'
            ), (
                711, '', '8f70e777-08b8-4ea6-9df7-c63a0daacdef', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/d1.png', '2026-11-19 03:52:37.760793'
            ), (
                712, '', '8f70e777-08b8-4ea6-9df7-c63a0daacdef', 1, 'http://localhost:3005/uploads/soal-CIFT/9-page/e1.png', '2026-11-19 03:52:37.762131'
            ), (
                713, '', '8f70e777-08b8-4ea6-9df7-c63a0daacdef', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/f1.png', '2026-11-19 03:52:37.763420'
            ), (
                714, '', 'b1eddc36-8321-40da-a16b-ae7f2ab6ee4d', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/a2.png', '2026-11-19 03:52:37.766057'
            ), (
                715, '', 'b1eddc36-8321-40da-a16b-ae7f2ab6ee4d', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/b2.png', '2026-11-19 03:52:37.767364'
            ), (
                716, '', 'b1eddc36-8321-40da-a16b-ae7f2ab6ee4d', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/c2.png', '2026-11-19 03:52:37.768595'
            ), (
                717, '', 'b1eddc36-8321-40da-a16b-ae7f2ab6ee4d', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/d2.png', '2026-11-19 03:52:37.769798'
            ), (
                718, '', 'b1eddc36-8321-40da-a16b-ae7f2ab6ee4d', 1, 'http://localhost:3005/uploads/soal-CIFT/9-page/e2.png', '2026-11-19 03:52:37.771043'
            ), (
                719, '', 'b1eddc36-8321-40da-a16b-ae7f2ab6ee4d', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/f2.png', '2026-11-19 03:52:37.772351'
            ), (
                720, '', '2880141a-fac1-48cb-83dc-32343a0c7db9', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/a3.png', '2026-11-19 03:52:37.774930'
            ), (
                721, '', '2880141a-fac1-48cb-83dc-32343a0c7db9', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/b3.png', '2026-11-19 03:52:37.776231'
            ), (
                722, '', '2880141a-fac1-48cb-83dc-32343a0c7db9', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/c3.png', '2026-11-19 03:52:37.777572'
            ), (
                723, '', '2880141a-fac1-48cb-83dc-32343a0c7db9', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/d3.png', '2026-11-19 03:52:37.778833'
            ), (
                724, '', '2880141a-fac1-48cb-83dc-32343a0c7db9', 1, 'http://localhost:3005/uploads/soal-CIFT/9-page/e3.png', '2026-11-19 03:52:37.780093'
            ), (
                725, '', '2880141a-fac1-48cb-83dc-32343a0c7db9', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/f3.png', '2026-11-19 03:52:37.781342'
            ), (
                726, '', 'af3db74e-00ca-4d9c-90d5-23ae09b4aeda', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/a4.png', '2026-11-19 03:52:37.785704'
            ), (
                727, '', 'af3db74e-00ca-4d9c-90d5-23ae09b4aeda', 1, 'http://localhost:3005/uploads/soal-CIFT/9-page/b4.png', '2026-11-19 03:52:37.787183'
            ), (
                728, '', 'af3db74e-00ca-4d9c-90d5-23ae09b4aeda', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/c4.png', '2026-11-19 03:52:37.788508'
            ), (
                729, '', 'af3db74e-00ca-4d9c-90d5-23ae09b4aeda', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/d4.png', '2026-11-19 03:52:37.789871'
            ), (
                730, '', 'af3db74e-00ca-4d9c-90d5-23ae09b4aeda', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/e4.png', '2026-11-19 03:52:37.791404'
            ), (
                731, '', 'af3db74e-00ca-4d9c-90d5-23ae09b4aeda', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/f4.png', '2026-11-19 03:52:37.792806'
            ), (
                732, '', 'fca971cf-c9ca-4359-920c-3b2a11695264', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/a5.png', '2026-11-19 03:52:37.795421'
            ), (
                733, '', 'fca971cf-c9ca-4359-920c-3b2a11695264', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/b5.png', '2026-11-19 03:52:37.796834'
            ), (
                734, '', 'fca971cf-c9ca-4359-920c-3b2a11695264', 1, 'http://localhost:3005/uploads/soal-CIFT/9-page/c5.png', '2026-11-19 03:52:37.798334'
            ), (
                735, '', 'fca971cf-c9ca-4359-920c-3b2a11695264', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/d5.png', '2026-11-19 03:52:37.799717'
            ), (
                736, '', 'fca971cf-c9ca-4359-920c-3b2a11695264', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/e5.png', '2026-11-19 03:52:37.800948'
            ), (
                737, '', 'fca971cf-c9ca-4359-920c-3b2a11695264', 0, 'http://localhost:3005/uploads/soal-CIFT/9-page/f5.png', '2026-11-19 03:52:37.802302'
            ), (
                738, '', 'ef4fc361-a5a5-4972-9688-f570d3525341', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/a1.png', '2026-11-19 03:52:37.805143'
            ), (
                739, '', 'ef4fc361-a5a5-4972-9688-f570d3525341', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b1.png', '2026-11-19 03:52:37.806511'
            ), (
                740, '', 'ef4fc361-a5a5-4972-9688-f570d3525341', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c1.png', '2026-11-19 03:52:37.807833'
            ), (
                741, '', 'ef4fc361-a5a5-4972-9688-f570d3525341', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/d1.png', '2026-11-19 03:52:37.809254'
            ), (
                742, '', 'ef4fc361-a5a5-4972-9688-f570d3525341', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e1.png', '2026-11-19 03:52:37.810537'
            ), (
                743, '', 'ef4fc361-a5a5-4972-9688-f570d3525341', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f1.png', '2026-11-19 03:52:37.811797'
            ), (
                744, '', '14f0382e-619f-47d0-a043-6a0f7c1d562e', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/a2.png', '2026-11-19 03:52:37.814534'
            ), (
                745, '', '14f0382e-619f-47d0-a043-6a0f7c1d562e', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b2.png', '2026-11-19 03:52:37.815790'
            ), (
                746, '', '14f0382e-619f-47d0-a043-6a0f7c1d562e', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c2.png', '2026-11-19 03:52:37.816932'
            ), (
                747, '', '14f0382e-619f-47d0-a043-6a0f7c1d562e', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d2.png', '2026-11-19 03:52:37.818109'
            ), (
                748, '', '14f0382e-619f-47d0-a043-6a0f7c1d562e', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/e2.png', '2026-11-19 03:52:37.819372'
            ), (
                749, '', '14f0382e-619f-47d0-a043-6a0f7c1d562e', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f2.png', '2026-11-19 03:52:37.820752'
            ), (
                750, '', '2d0dae59-3c01-4a7d-8e6e-acd248f6df48', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/a3.png', '2026-11-19 03:52:37.823286'
            ), (
                751, '', '2d0dae59-3c01-4a7d-8e6e-acd248f6df48', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b3.png', '2026-11-19 03:52:37.824538'
            ), (
                752, '', '2d0dae59-3c01-4a7d-8e6e-acd248f6df48', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c3.png', '2026-11-19 03:52:37.825792'
            ), (
                753, '', '2d0dae59-3c01-4a7d-8e6e-acd248f6df48', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d3.png', '2026-11-19 03:52:37.827101'
            ), (
                754, '', '2d0dae59-3c01-4a7d-8e6e-acd248f6df48', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/e3.png', '2026-11-19 03:52:37.828345'
            ), (
                755, '', '2d0dae59-3c01-4a7d-8e6e-acd248f6df48', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f3.png', '2026-11-19 03:52:37.829639'
            ), (
                756, '', '91302d72-5bcf-45ab-9741-ffac9320d62c', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/a4.png', '2026-11-19 03:52:37.832159'
            ), (
                757, '', '91302d72-5bcf-45ab-9741-ffac9320d62c', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b4.png', '2026-11-19 03:52:37.833506'
            ), (
                758, '', '91302d72-5bcf-45ab-9741-ffac9320d62c', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c4.png', '2026-11-19 03:52:37.834710'
            ), (
                759, '', '91302d72-5bcf-45ab-9741-ffac9320d62c', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d4.png', '2026-11-19 03:52:37.835859'
            ), (
                760, '', '91302d72-5bcf-45ab-9741-ffac9320d62c', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e4.png', '2026-11-19 03:52:37.837115'
            ), (
                761, '', '91302d72-5bcf-45ab-9741-ffac9320d62c', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f4.png', '2026-11-19 03:52:37.838323'
            ), (
                762, '', '33743abe-beae-4c21-8c96-744d630fe631', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/a5.png', '2026-11-19 03:52:37.841195'
            ), (
                763, '', '33743abe-beae-4c21-8c96-744d630fe631', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b5.png', '2026-11-19 03:52:37.842763'
            ), (
                764, '', '33743abe-beae-4c21-8c96-744d630fe631', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c5.png', '2026-11-19 03:52:37.844088'
            ), (
                765, '', '33743abe-beae-4c21-8c96-744d630fe631', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d5.png', '2026-11-19 03:52:37.845401'
            ), (
                766, '', '33743abe-beae-4c21-8c96-744d630fe631', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e5.png', '2026-11-19 03:52:37.846749'
            ), (
                767, '', '33743abe-beae-4c21-8c96-744d630fe631', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f5.png', '2026-11-19 03:52:37.848140'
            ), (
                768, '', '18271802-f018-45fd-a000-b16505c1e57f', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/a6.png', '2026-11-19 03:52:37.850915'
            ), (
                769, '', '18271802-f018-45fd-a000-b16505c1e57f', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b6.png', '2026-11-19 03:52:37.852414'
            ), (
                770, '', '18271802-f018-45fd-a000-b16505c1e57f', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/c6.png', '2026-11-19 03:52:37.853883'
            ), (
                771, '', '18271802-f018-45fd-a000-b16505c1e57f', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d6.png', '2026-11-19 03:52:37.855202'
            ), (
                772, '', '18271802-f018-45fd-a000-b16505c1e57f', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e6.png', '2026-11-19 03:52:37.856451'
            ), (
                773, '', '18271802-f018-45fd-a000-b16505c1e57f', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/f6.png', '2026-11-19 03:52:37.857717'
            ), (
                774, '', '3a464b71-a7ae-49de-88ae-c9134eda8b5e', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/a7.png', '2026-11-19 03:52:37.860185'
            ), (
                775, '', '3a464b71-a7ae-49de-88ae-c9134eda8b5e', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b7.png', '2026-11-19 03:52:37.861411'
            ), (
                776, '', '3a464b71-a7ae-49de-88ae-c9134eda8b5e', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/c7.png', '2026-11-19 03:52:37.862659'
            ), (
                777, '', '3a464b71-a7ae-49de-88ae-c9134eda8b5e', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d7.png', '2026-11-19 03:52:37.863917'
            ), (
                778, '', '3a464b71-a7ae-49de-88ae-c9134eda8b5e', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e7.png', '2026-11-19 03:52:37.865168'
            ), (
                779, '', '3a464b71-a7ae-49de-88ae-c9134eda8b5e', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f7.png', '2026-11-19 03:52:37.866437'
            ), (
                780, '', '4b07c131-fff2-48b1-bdda-95f68a24de00', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/a8.png', '2026-11-19 03:52:37.868834'
            ), (
                781, '', '4b07c131-fff2-48b1-bdda-95f68a24de00', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/b8.png', '2026-11-19 03:52:37.870094'
            ), (
                782, '', '4b07c131-fff2-48b1-bdda-95f68a24de00', 1, 'http://localhost:3005/uploads/soal-CIFT/10-page/c8.png', '2026-11-19 03:52:37.871341'
            ), (
                783, '', '4b07c131-fff2-48b1-bdda-95f68a24de00', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/d8.png', '2026-11-19 03:52:37.872574'
            ), (
                784, '', '4b07c131-fff2-48b1-bdda-95f68a24de00', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/e8.png', '2026-11-19 03:52:37.873771'
            ), (
                785, '', '4b07c131-fff2-48b1-bdda-95f68a24de00', 0, 'http://localhost:3005/uploads/soal-CIFT/10-page/f8.png', '2026-11-19 03:52:37.875025'
            ), (
                786, '', '875f3bb4-f909-4526-b96d-385d037cbf44', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/a1.png', '2026-11-19 03:52:37.879001'
            ), (
                787, '', '875f3bb4-f909-4526-b96d-385d037cbf44', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/b1.png', '2026-11-19 03:52:37.880275'
            ), (
                788, '', '875f3bb4-f909-4526-b96d-385d037cbf44', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/c1.png', '2026-11-19 03:52:37.881680'
            ), (
                789, '', '875f3bb4-f909-4526-b96d-385d037cbf44', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/d1.png', '2026-11-19 03:52:37.883132'
            ), (
                790, '', '875f3bb4-f909-4526-b96d-385d037cbf44', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/e1.png', '2026-11-19 03:52:37.884509'
            ), (
                791, '', '88f18f0f-e0d7-4fcb-b364-bce4fa937639', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/a2.png', '2026-11-19 03:52:37.887082'
            ), (
                792, '', '88f18f0f-e0d7-4fcb-b364-bce4fa937639', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/b2.png', '2026-11-19 03:52:37.888417'
            ), (
                793, '', '88f18f0f-e0d7-4fcb-b364-bce4fa937639', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/c2.png', '2026-11-19 03:52:37.889721'
            ), (
                794, '', '88f18f0f-e0d7-4fcb-b364-bce4fa937639', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/d2.png', '2026-11-19 03:52:37.890955'
            ), (
                795, '', '88f18f0f-e0d7-4fcb-b364-bce4fa937639', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/e2.png', '2026-11-19 03:52:37.892117'
            ), (
                796, '', 'f2b84fc5-64f6-472e-936d-3a90349d39f8', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/a3.png', '2026-11-19 03:52:37.895132'
            ), (
                797, '', 'f2b84fc5-64f6-472e-936d-3a90349d39f8', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/b3.png', '2026-11-19 03:52:37.896941'
            ), (
                798, '', 'f2b84fc5-64f6-472e-936d-3a90349d39f8', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/c3.png', '2026-11-19 03:52:37.898994'
            ), (
                799, '', 'f2b84fc5-64f6-472e-936d-3a90349d39f8', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/d3.png', '2026-11-19 03:52:37.900672'
            ), (
                800, '', 'f2b84fc5-64f6-472e-936d-3a90349d39f8', 0, 'http://localhost:3005/uploads/soal-CIFT/11-page/e3.png', '2026-11-19 03:52:37.902175'
            ), (
                801, '', '2130601a-88f0-49ae-86ad-0b36c6f22878', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/a1.png', '2026-11-19 03:52:37.906708'
            ), (
                802, '', '2130601a-88f0-49ae-86ad-0b36c6f22878', 1, 'http://localhost:3005/uploads/soal-CIFT/12-page/b1.png', '2026-11-19 03:52:37.908043'
            ), (
                803, '', '2130601a-88f0-49ae-86ad-0b36c6f22878', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/c1.png', '2026-11-19 03:52:37.909456'
            ), (
                804, '', '2130601a-88f0-49ae-86ad-0b36c6f22878', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/d1.png', '2026-11-19 03:52:37.910711'
            ), (
                805, '', '2130601a-88f0-49ae-86ad-0b36c6f22878', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/e1.png', '2026-11-19 03:52:37.911948'
            ), (
                806, '', 'e88b7b34-f1a0-4c8a-9908-8675784f8750', 1, 'http://localhost:3005/uploads/soal-CIFT/12-page/a2.png', '2026-11-19 03:52:37.914802'
            ), (
                807, '', 'e88b7b34-f1a0-4c8a-9908-8675784f8750', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/b2.png', '2026-11-19 03:52:37.916115'
            ), (
                808, '', 'e88b7b34-f1a0-4c8a-9908-8675784f8750', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/c2.png', '2026-11-19 03:52:37.917463'
            ), (
                809, '', 'e88b7b34-f1a0-4c8a-9908-8675784f8750', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/d2.png', '2026-11-19 03:52:37.918812'
            ), (
                810, '', 'e88b7b34-f1a0-4c8a-9908-8675784f8750', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/e2.png', '2026-11-19 03:52:37.920149'
            ), (
                811, '', '72c034d8-678c-46a8-9e5f-c3ab00885b76', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/a3.png', '2026-11-19 03:52:37.922690'
            ), (
                812, '', '72c034d8-678c-46a8-9e5f-c3ab00885b76', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/b3.png', '2026-11-19 03:52:37.923902'
            ), (
                813, '', '72c034d8-678c-46a8-9e5f-c3ab00885b76', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/c3.png', '2026-11-19 03:52:37.926208'
            ), (
                814, '', '72c034d8-678c-46a8-9e5f-c3ab00885b76', 1, 'http://localhost:3005/uploads/soal-CIFT/12-page/d3.png', '2026-11-19 03:52:37.927473'
            ), (
                815, '', '72c034d8-678c-46a8-9e5f-c3ab00885b76', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/e3.png', '2026-11-19 03:52:37.928747'
            ), (
                816, '', 'bb480ce4-18ba-4c98-a674-096fad7995dd', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/a4.png', '2026-11-19 03:52:37.931412'
            ), (
                817, '', 'bb480ce4-18ba-4c98-a674-096fad7995dd', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/b4.png', '2026-11-19 03:52:37.932851'
            ), (
                818, '', 'bb480ce4-18ba-4c98-a674-096fad7995dd', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/c4.png', '2026-11-19 03:52:37.934214'
            ), (
                819, '', 'bb480ce4-18ba-4c98-a674-096fad7995dd', 1, 'http://localhost:3005/uploads/soal-CIFT/12-page/d4.png', '2026-11-19 03:52:37.935541'
            ), (
                820, '', 'bb480ce4-18ba-4c98-a674-096fad7995dd', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/e4.png', '2026-11-19 03:52:37.936858'
            ), (
                821, '', '29691fdf-edd5-4ae6-bf0a-2f66047605d3', 1, 'http://localhost:3005/uploads/soal-CIFT/12-page/a5.png', '2026-11-19 03:52:37.940793'
            ), (
                822, '', '29691fdf-edd5-4ae6-bf0a-2f66047605d3', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/b5.png', '2026-11-19 03:52:37.942177'
            ), (
                823, '', '29691fdf-edd5-4ae6-bf0a-2f66047605d3', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/c5.png', '2026-11-19 03:52:37.943983'
            ), (
                824, '', '29691fdf-edd5-4ae6-bf0a-2f66047605d3', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/d5.png', '2026-11-19 03:52:37.945536'
            ), (
                825, '', '29691fdf-edd5-4ae6-bf0a-2f66047605d3', 0, 'http://localhost:3005/uploads/soal-CIFT/12-page/e5.png', '2026-11-19 03:52:37.946866'
            ), (
                826, '', '5f582784-68ab-4b21-82dd-fcd1ab96c9aa', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/a1.png', '2026-11-19 03:52:37.949688'
            ), (
                827, '', '5f582784-68ab-4b21-82dd-fcd1ab96c9aa', 1, 'http://localhost:3005/uploads/soal-CIFT/Last-page/b1.png', '2026-11-19 03:52:37.950926'
            ), (
                828, '', '5f582784-68ab-4b21-82dd-fcd1ab96c9aa', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/c1.png', '2026-11-19 03:52:37.952227'
            ), (
                829, '', '5f582784-68ab-4b21-82dd-fcd1ab96c9aa', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/d1.png', '2026-11-19 03:52:37.953478'
            ), (
                830, '', '5f582784-68ab-4b21-82dd-fcd1ab96c9aa', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/e1.png', '2026-11-19 03:52:37.954855'
            ), (
                831, '', '81a65902-d702-4160-87b2-0181f49bec49', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/a2.png', '2026-11-19 03:52:37.957464'
            ), (
                832, '', '81a65902-d702-4160-87b2-0181f49bec49', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/b2.png', '2026-11-19 03:52:37.958673'
            ), (
                833, '', '81a65902-d702-4160-87b2-0181f49bec49', 1, 'http://localhost:3005/uploads/soal-CIFT/Last-page/c2.png', '2026-11-19 03:52:37.959923'
            ), (
                834, '', '81a65902-d702-4160-87b2-0181f49bec49', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/d2.png', '2026-11-19 03:52:37.961258'
            ), (
                835, '', '81a65902-d702-4160-87b2-0181f49bec49', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/e2.png', '2026-11-19 03:52:37.962548'
            ), (
                836, '', '0443818d-9f2f-4f8a-a66c-6a7a4f170510', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/a3.png', '2026-11-19 03:52:37.965019'
            ), (
                837, '', '0443818d-9f2f-4f8a-a66c-6a7a4f170510', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/b3.png', '2026-11-19 03:52:37.966425'
            ), (
                838, '', '0443818d-9f2f-4f8a-a66c-6a7a4f170510', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/c3.png', '2026-11-19 03:52:37.967712'
            ), (
                839, '', '0443818d-9f2f-4f8a-a66c-6a7a4f170510', 1, 'http://localhost:3005/uploads/soal-CIFT/Last-page/d3.png', '2026-11-19 03:52:37.969034'
            ), (
                840, '', '0443818d-9f2f-4f8a-a66c-6a7a4f170510', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/e3.png', '2026-11-19 03:52:37.970420'
            ), (
                841, '', '51447b05-ff19-4dc5-a761-7bfd1c1d8269', 1, 'http://localhost:3005/uploads/soal-CIFT/Last-page/a4.png', '2026-11-19 03:52:37.972970'
            ), (
                842, '', '51447b05-ff19-4dc5-a761-7bfd1c1d8269', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/b4.png', '2026-11-19 03:52:37.974242'
            ), (
                843, '', '51447b05-ff19-4dc5-a761-7bfd1c1d8269', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/c4.png', '2026-11-19 03:52:37.975425'
            ), (
                844, '', '51447b05-ff19-4dc5-a761-7bfd1c1d8269', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/d4.png', '2026-11-19 03:52:37.976601'
            ), (
                845, '', '51447b05-ff19-4dc5-a761-7bfd1c1d8269', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/e4.png', '2026-11-19 03:52:37.977862'
            ), (
                846, '', '482b64b2-c0c0-4a65-a87d-ec54e27771fe', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/a5.png', '2026-11-19 03:52:37.980953'
            ), (
                847, '', '482b64b2-c0c0-4a65-a87d-ec54e27771fe', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/b5.png', '2026-11-19 03:52:37.982283'
            ), (
                848, '', '482b64b2-c0c0-4a65-a87d-ec54e27771fe', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/c5.png', '2026-11-19 03:52:37.983510'
            ), (
                849, '', '482b64b2-c0c0-4a65-a87d-ec54e27771fe', 1, 'http://localhost:3005/uploads/soal-CIFT/Last-page/d5.png', '2026-11-19 03:52:37.984796'
            ), (
                850, '', '482b64b2-c0c0-4a65-a87d-ec54e27771fe', 0, 'http://localhost:3005/uploads/soal-CIFT/Last-page/e5.png', '2026-11-19 03:52:37.986087'
            )
    ) V (
        id, choiceText, questionId, status, imagePath, created_at
    );

-- -----------------------------------------------------