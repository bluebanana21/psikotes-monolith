create table if not exists questions(
    id UUID PRIMARY KEY default(uuid()),
    noSoal int,
    noSoalOverall int,
    questionText varchar(255),
    questionType ENUM('choice', 'essay', 'multi-choice'),
    sectionId UUID,
    imagePath LONGTEXT,
    questionInstructions TEXT,
    created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT FK_questionSection FOREIGN KEY (sectionId) REFERENCES sections(id) ON DELETE CASCADE 
   
);
