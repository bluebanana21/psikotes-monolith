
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


