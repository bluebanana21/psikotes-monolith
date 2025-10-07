import db from "../config/database.conf.ts";

const initializeTables = `
create table if not exists users (
    id int PRIMARY KEY AUTO_INCREMENT,
    name varchar(255),
    email varchar(255) UNIQUE,
    password varchar(255),
    gender ENUM('Laki-laki','Perempuan'),
    DoB date,
    PoB varchar(255),
    role ENUM('admin', 'super_admin', 'user'),
    JWT LONGTEXT,
    status ENUM('unverified','verified')
);

create table if not exists surveys (
    id int PRIMARY KEY AUTO_INCREMENT,
    title varchar(255),
    description varchar(255),
    startDate date,
    endDate date
);

create table if not exists sections(
    id int PRIMARY KEY AUTO_INCREMENT,
    surveyId int,
    CONSTRAINT FK_sectionSurvey FOREIGN KEY (surveyId) REFERENCES surveys(id)
);

create table if not exists questions(
    id int PRIMARY KEY AUTO_INCREMENT,
    noSoal int,
    questionText varchar(255),
    questionType ENUM('choice', 'essay', 'scale'),
    sectionId int ,
    imagePath LONGTEXT,
    CONSTRAINT FK_questionSection FOREIGN KEY (sectionId) REFERENCES sections(id)    
);

create table if not exists questionchoices(
    id int PRIMARY KEY AUTO_INCREMENT,
    choiceText varchar(255),
    questionId int ,
    status int, 
    imagePath LONGTEXT,
    CONSTRAINT FK_questionChoiceQuestion FOREIGN KEY (questionId) REFERENCES questions(id)
);

create table if not exists answers(
    id int PRIMARY KEY AUTO_INCREMENT,
    takerId int NOT NULL,
    answerText varchar(255),
    questionId int NOT NULL,
    CONSTRAINT FK_answerUser FOREIGN KEY (takerId) REFERENCES users(id),
    CONSTRAINT FK_answerQuestions FOREIGN KEY (questionId) REFERENCES questions(id)

);

create table if not exists answerchoices(
    id int PRIMARY KEY AUTO_INCREMENT,
    takerId int NOT NULL,
    questionChoiceId int NOT NULL,
    CONSTRAINT FK_answerChoiceUser FOREIGN KEY (takerId) REFERENCES users(id),
    CONSTRAINT FK_ACQC FOREIGN KEY (questionChoiceId) REFERENCES questionchoices(id)
);

create table if not exists results(
    id int PRIMARY KEY AUTO_INCREMENT,
    takerId int NOT NULL,
    surveyId int NOT NULL,
    results longtext NOT NULL,
    CONSTRAINT FK_resultsUser FOREIGN KEY (takerId) REFERENCES users(id),
    CONSTRAINT FK_resultsSurvey FOREIGN KEY (surveyId) REFERENCES surveys(id)
);

create table if not exists reviews(
    id int PRIMARY KEY AUTO_INCREMENT,
    resultId int NOT NULL,
    jumlahBenar int,
    description ENUM('disarankan', 'dipertimbangkan', 'tidak disarankan'),
    IQscore int,
    scale int,
    CONSTRAINT FK_reviewResult FOREIGN KEY (resultId) REFERENCES results(id)
);

create table if not exists kostickresults (
  id int PRIMARY KEY AUTO_INCREMENT,
  userId int,
  G int,
  L int, 
  I int,
  T int,
  V int, 
  S int,
  R int, 
  D int,
  C int, 
  E int,
  N int, 
  A int, 
  P int, 
  X int, 
  B int, 
  O int, 
  Z int, 
  K int, 
  F int, 
  W int,
  CONSTRAINT FK_papiKResultUser FOREIGN KEY  (userId) REFERENCES users(id)
);

create table if not exists aspect(
  id int PRIMARY KEY AUTO_INCREMENT,
  aspect varchar(255)
);

create table if not exists traits (
  id int PRIMARY KEY AUTO_INCREMENT,
  sifat varchar(255),
  code varchar(1),
  aspectId int,
  CONSTRAINT FK_traitsAspect FOREIGN KEY(aspectId) REFERENCES aspect(id)
);

create table if not exists papiKrules (
  id int PRIMARY KEY AUTO_INCREMENT,
  traitId int,
  threshold int,
  highValueText varchar(255),
  lowValueText varchar(255),
  CONSTRAINT FK_papiKRulesTraits FOREIGN KEY(traitId) REFERENCES traits(id)
);
`;

db.query(initializeTables, function (err: any) {
  if (err) throw err;
  console.info("Table created");
});

export default initializeTables;
