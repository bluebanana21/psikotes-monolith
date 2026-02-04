create table if not exists users (
  id int PRIMARY KEY AUTO_INCREMENT,
    name varchar(255),
    email varchar(255) UNIQUE,
    password varchar(255),
    jenisKelamin ENUM('Laki-laki','Perempuan'),
    education varchar(255),
    clientId int,
    positionId int,
    DoB DATE,
    PoB varchar(255),
    role ENUM('admin', 'super_admin', 'user'),
    status ENUM('unverified','verified'),
    profileImage varchar(255),
    verificationImage LONGTEXT,
    CONSTRAINT FK_userPosition FOREIGN KEY (positionId) REFERENCES positionrules(id) ON DELETE SET NULL ,
    CONSTRAINT FK_positionClient FOREIGN KEY (clientId) REFERENCES clientpersada(id) ON DELETE SET NULL 
);
