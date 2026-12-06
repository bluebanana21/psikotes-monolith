create table if not exists accountInvitations (
    id int PRIMARY KEY AUTO_INCREMENT,
    userId INT,
    tokenHash VARCHAR(255),
    expiresAt DATETIME,
    usedAt DATETIME,
    createdAt DATETIME,
    CONSTRAINT FK_invitationUser FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE
)