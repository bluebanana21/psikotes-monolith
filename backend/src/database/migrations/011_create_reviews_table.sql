create table if not exists reviews(
    id int PRIMARY KEY AUTO_INCREMENT,
    resultId int NOT NULL,
    testDate DATE,
    jumlahBenar int,
    description varchar(255),
    IQscore int,
    scale int,
    keterangan enum('Disarankan', 'Dipertimbangkan', 'Tidak disarankan'),
    timeToFinish int,
    CONSTRAINT FK_reviewResult FOREIGN KEY (resultId) REFERENCES results(id) ON DELETE CASCADE 
);
