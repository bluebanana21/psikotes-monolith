
create table if not exists questionchoices(
    id int PRIMARY KEY AUTO_INCREMENT,
    choiceText varchar(255),
    questionId UUID,
    status int, 
    imagePath LONGTEXT,
    FOREIGN KEY (questionId) REFERENCES questions(id) ON DELETE CASCADE 
);
