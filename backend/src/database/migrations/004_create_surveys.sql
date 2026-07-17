create table if not exists surveys (
    id int PRIMARY KEY AUTO_INCREMENT,
    title varchar(255),
    description TEXT,
    startDate date,
    endDate date
);
