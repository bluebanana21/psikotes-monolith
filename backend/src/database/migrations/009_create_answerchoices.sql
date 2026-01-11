create table if not exists answerchoices(
    id int PRIMARY KEY AUTO_INCREMENT,
    takerId int NOT NULL,
    questionChoiceId int NOT NULL,
    CONSTRAINT FK_answerChoiceUser FOREIGN KEY (takerId) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT FK_ACQC FOREIGN KEY (questionChoiceId) REFERENCES questionchoices(id) ON DELETE CASCADE 

);
