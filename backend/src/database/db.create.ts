import db from "../config/database.conf.ts";

//KU = kecerdasan umum
//DT = Daya tangkap

const initializeTables = `

create table if not exists clientpersada(
  id int PRIMARY KEY AUTO_INCREMENT,
  clientName varchar(255)
);

create table if not exists positionrules (
  id int PRIMARY KEY AUTO_INCREMENT,
  positionName varchar(255),
  positionDesc TEXT,
  positionRole ENUM('Leader', 'Staff', 'Other'),
  KUStandard int,
  DTStandard int,
  GStandard int,
  LStandard int,
  IStandard int,
  TStandard int,
  VStandard int, 
  SStandard int,
  RStandard int, 
  DStandard int,
  CStandard int, 
  EStandard int,
  NStandard int, 
  AStandard int, 
  PStandard int, 
  XStandard int, 
  BStandard int, 
  OStandard int, 
  ZStandard int, 
  KStandard int, 
  FStandard int,
  WStandard int
);

create table if not exists users (
  id int PRIMARY KEY AUTO_INCREMENT,
    name varchar(255),
    email varchar(255) UNIQUE,
    password varchar(255),
    jenisKelamin ENUM('Laki-laki','Perempuan'),
    education varchar(255),
    clientId int,
    positionId int,
    DoB date,
    PoB varchar(255),
    role ENUM('admin', 'super_admin', 'user'),
    status ENUM('unverified','verified'),
    CONSTRAINT FK_userPosition FOREIGN KEY (positionId) REFERENCES positionrules(id) ON DELETE SET NULL ,
    CONSTRAINT FK_positionClient FOREIGN KEY (clientId) REFERENCES clientpersada(id) ON DELETE SET NULL 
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
    surveyInstructions TEXT,
    time int,
    stage varchar(255),
    surveyId int,
    CONSTRAINT FK_sectionSurvey FOREIGN KEY (surveyId) REFERENCES surveys(id) ON DELETE CASCADE 
);

create table if not exists questions(
    id int PRIMARY KEY AUTO_INCREMENT,
    noSoal int,
    noSoalOverall int,
    questionText varchar(255),
    questionType ENUM('choice', 'essay', 'multi-choice'),
    sectionId int ,
    imagePath LONGTEXT,
    CONSTRAINT FK_questionSection FOREIGN KEY (sectionId) REFERENCES sections(id) ON DELETE CASCADE 
   
);

create table if not exists questionchoices(
    id int PRIMARY KEY AUTO_INCREMENT,
    choiceText varchar(255),
    questionId int ,
    status int, 
    imagePath LONGTEXT,
    CONSTRAINT FK_questionChoiceQuestion FOREIGN KEY (questionId) REFERENCES questions(id) ON DELETE CASCADE 
);

create table if not exists answers(
    id int PRIMARY KEY AUTO_INCREMENT,
    takerId int NOT NULL,
    answerText varchar(255),
    questionId int NOT NULL,
    CONSTRAINT FK_answerUser FOREIGN KEY (takerId) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT FK_answerQuestions FOREIGN KEY (questionId) REFERENCES questions(id) ON DELETE CASCADE 
);

create table if not exists answerchoices(
    id int PRIMARY KEY AUTO_INCREMENT,
    takerId int NOT NULL,
    questionChoiceId int NOT NULL,
    CONSTRAINT FK_answerChoiceUser FOREIGN KEY (takerId) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT FK_ACQC FOREIGN KEY (questionChoiceId) REFERENCES questionchoices(id) ON DELETE CASCADE 

);

create table if not exists results(
    id int PRIMARY KEY AUTO_INCREMENT,
    takerId int NOT NULL,
    surveyId int NOT NULL,
    results longtext NOT NULL,
    timeToFinish int,
    CONSTRAINT FK_resultsUser FOREIGN KEY (takerId) REFERENCES users(id) ON DELETE CASCADE ,
    CONSTRAINT FK_resultsSurvey FOREIGN KEY (surveyId) REFERENCES surveys(id) ON DELETE CASCADE 

);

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
  CONSTRAINT FK_papiKResultUser FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE 
);

create table if not exists positionconditions (
  id int PRIMARY KEY AUTO_INCREMENT,
  positionId int,
  DS1 varchar(255),
  DS2 varchar(255),
  DI1 varchar(255),
  DI2 varchar(255),
  TD1 varchar(255),
  TD2 varchar(255),
  CONSTRAINT FK_pcP FOREIGN KEY (positionId) REFERENCES positionrules(id) ON DELETE CASCADE 
);

create table if not exists otpCodes(
  id int PRIMARY KEY AUTO_INCREMENT,
  email varchar(255),
  otpCode varchar(6),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP NOT NULL,
  is_verified BOOLEAN DEFAULT FALSE
);

`;

db.query(initializeTables, function (err: any) {
  if (err) throw err;
  console.info("Table created");
});

export default initializeTables;
