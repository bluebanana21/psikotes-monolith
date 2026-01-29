create table if not exists questions(
    id int PRIMARY KEY AUTO_INCREMENT,
    noSoal int,
    noSoalOverall int,
    questionText varchar(255),
    questionType ENUM('choice', 'essay', 'multi-choice'),
    sectionId int ,
    imagePath LONGTEXT,
    questionInstructions TEXT,
    CONSTRAINT FK_questionSection FOREIGN KEY (sectionId) REFERENCES sections(id) ON DELETE CASCADE 
   
);
