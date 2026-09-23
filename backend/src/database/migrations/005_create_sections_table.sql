create table if not exists sections(
    id UUID PRIMARY KEY default(uuid()),
    time int,
    stage varchar(255),
    surveyId int,
    created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT FK_sectionSurvey FOREIGN KEY (surveyId) REFERENCES surveys(id) ON DELETE CASCADE 
);
