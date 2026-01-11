
create table if not exists results(
    id int PRIMARY KEY AUTO_INCREMENT,
    takerId int NOT NULL,
    surveyId int NOT NULL,
    results longtext NOT NULL,
    timeToFinish int,
    CONSTRAINT FK_resultsUser FOREIGN KEY (takerId) REFERENCES users(id) ON DELETE CASCADE ,
    CONSTRAINT FK_resultsSurvey FOREIGN KEY (surveyId) REFERENCES surveys(id) ON DELETE CASCADE 

);
