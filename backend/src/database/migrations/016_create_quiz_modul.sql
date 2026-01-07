create table if not exists modulInfo (
    id int PRIMARY KEY AUTO_INCREMENT,
    title varchar(255),
    description varchar(255),
    tujuanAsessment varchar(255),
    elemOfMeasurement LONGTEXT,
    measuredCapabilities LONGTEXT,
    waktuPengerjaan int,
    jumlahSoal int,
    quizId int,
    CONSTRAINT FK_modulQuiz FOREIGN KEY (quizId) REFERENCES surveys(id) ON DELETE CASCADE 
);