create table if not exists sections(
    id int PRIMARY KEY AUTO_INCREMENT,
    surveyInstructions TEXT,
    time int,
    stage varchar(255),
    surveyId int,
    CONSTRAINT FK_sectionSurvey FOREIGN KEY (surveyId) REFERENCES surveys(id) ON DELETE CASCADE 
);
