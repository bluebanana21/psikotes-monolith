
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
