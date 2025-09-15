import bcrypt from "bcrypt";
import db from "../config/database.conf.ts";
import type { RowDataPacket } from "mysql2";
import tokenSender from "../config/tokenSender.ts";

export class authController {
  static async register(req: any, res: any) {
    const { name, email, password } = req.body;

    try {
      const query = `insert into users (name, email, status) values (?, ?, ?)`;
      db.query(query, [name, email, 'pending'], (err, result) => {
        if (err) throw err;
        console.info("user entered into database");
        tokenSender.sendEmail("m.affanfahrozi@gmail.com");
        res.status(201).send(JSON.stringify("user registered successfully"));
      });

    } catch (error) {
      res.status(500).send(JSON.stringify(`error registering user: ${error}`));
    }
  }



  static async login(req: any, res: any) {
    const { email, password } = req.body;
    const query = `select * from users where email = ?`;
    db.query<RowDataPacket[]>(query, [email], async (err, results) => {
      if (err) throw err;
      if (results.length > 0) {
        const user = results[0] as RowDataPacket & { password: string };
        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
          res.status(200).send("Login successful");
        } else {
          res.status(401).send("Invalid credentials");
        }
      } else {
        res.status(404).send("User not found");
      }
    });
  }
}
