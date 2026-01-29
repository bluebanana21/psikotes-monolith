
create table if not exists questionchoices(
    id int PRIMARY KEY AUTO_INCREMENT,
    choiceText varchar(255),
    questionId int ,
    status int, 
    imagePath LONGTEXT,
    CONSTRAINT FK_questionChoiceQuestion FOREIGN KEY (questionId) REFERENCES questions(id) ON DELETE CASCADE 
);
