import db from "../config/database.conf.ts";
import bcrypt from "bcrypt";

const plainPassword = "12341234";
const saltRounds = 10;

bcrypt.hash(plainPassword, saltRounds, (error, hashedPassword) => {
  if (error) throw error;

  const insertUsers = `
  INSERT INTO users (name, email, password, jenisKelamin, education, position, DoB, PoB, status, role)
  SELECT 'test', 'test@gmail.com', '${hashedPassword}', "Laki-laki", "S1", "HR" ,DATE('2013-02-12'), 'Jakarta', 'verified', 'super_admin'
  FROM dual
  WHERE NOT EXISTS (SELECT 1 FROM users WHERE name = 'test' AND email = 'test@gmail.com');

  INSERT INTO users (name, email, password, jenisKelamin, education, position, DoB, PoB, status, role)
  SELECT 'testadmin', 'admin@gmail.com', '${hashedPassword}', "Perempuan", "S2", "IT",DATE('2013-02-12'), 'Jakarta', 'verified', 'admin'
  FROM dual
  WHERE NOT EXISTS (SELECT 1 FROM users WHERE name = 'testadmin' AND email = 'admin@gmail.com');
`;

  db.query(insertUsers, function (err: any) {
    if (err) throw err;
    console.log("successfully inserted users");
    console.log("Connection successfully established. Request away");
  });
});

export default {};
