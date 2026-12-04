import db from "../config/database.conf.js";
import bcrypt from "bcrypt";

const plainPassword = "Abcd1234";
const saltRounds = 10;

export function insertUsers() {
  bcrypt.hash(plainPassword, saltRounds, (error, hashedPassword) => {
    if (error) throw error;

    const insertUsers = `
  INSERT INTO users (name, email, password, jenisKelamin, education, DoB, PoB, status, role, profileImage)
  SELECT 'test', 'test@gmail.com', '${hashedPassword}', "Laki-laki", "S1" ,DATE('2013-02-12'), 'Jakarta', 'verified', 'super_admin', ''
  FROM dual
  WHERE NOT EXISTS (SELECT 1 FROM users WHERE name = 'test' OR email = 'test@gmail.com');

  INSERT INTO users (name, email, password, jenisKelamin, education, DoB, PoB, status, role, profileImage)
  SELECT 'testadmin', 'admin@gmail.com', '${hashedPassword}', "Perempuan", "S2", DATE('2013-02-12'), 'Jakarta', 'verified', 'super_admin', ''
  FROM dual
  WHERE NOT EXISTS (SELECT 1 FROM users WHERE name = 'testadmin' OR email = 'admin@gmail.com');
`;

    return db.query(insertUsers, function (err: any) {
      if (err) throw err;
      console.log("successfully inserted users");
      console.log("Connection successfully established. Request away");
    });
  });
}
