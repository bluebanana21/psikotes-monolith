create table if not exists otpCodes(
  id int PRIMARY KEY AUTO_INCREMENT,
  email varchar(255),
  otpCode varchar(6),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP NULL DEFAULT NULL,
  is_verified BOOLEAN DEFAULT FALSE
);


CREATE INDEX idx_email ON otpCodes(email);
CREATE INDEX idx_expires ON otpCodes(expires_at);
