create table if not exists answers(
    id int PRIMARY KEY AUTO_INCREMENT,
    takerId int NOT NULL,
    answerText varchar(255),
    questionId int NOT NULL,
    CONSTRAINT FK_answerUser FOREIGN KEY (takerId) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT FK_answerQuestions FOREIGN KEY (questionId) REFERENCES questions(id) ON DELETE CASCADE 
);
