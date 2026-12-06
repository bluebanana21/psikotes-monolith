import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { broadcastUpdate, validatedJWT } from "../server/index.js";
import { dbUserService } from "../services/database/db.user.service.js";
import { dbMiscService } from "../services/database/db.misc.service.js";
import "dotenv/config";

const isWeakPassword = (password: string) => {
  return !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}/.test(password);
};

export class userController {
  static async getUser(req: any, res: any) {
    const { userId } = req.params;
    try {
      if (userId) {
        const data = await dbUserService.getUserById(userId);

        return res.status(200).json({
          success: true,
          message: "got users",
          data: data,
        });
      } else {
        const data = await dbUserService.getAllUsers();

        return res.status(200).json({
          success: true,
          message: "got users",
          data: data,
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error occured: ${error}`,
      });
    }
  }

  static async getUserByEmail(req: any, res: any) {
    try {
      const email = req.body;
      if (!email) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      const results = await dbUserService.getUserByEmail(email);

      return res.status(200).json({
        success: true,
        message: `got user`,
        data: results,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error`,
      });
    }
  }

  static async updateUserAdminSide(req: any, res: any) {
    try {
      const { userId } = req.params;
      const { name, education, jenisKelamin, PoB, DoB, profileImage } =
        req.body;

      if (
        !userId ||
        !name ||
        !education ||
        !jenisKelamin ||
        !PoB ||
        !DoB ||
        !profileImage
      ) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }
      console.log("--- Updating user ---");

      const response = await dbUserService.updateUser(
        userId,
        name,
        education,
        jenisKelamin,
        PoB,
        DoB,
        profileImage,
      );

      // Broadcast user update to all connected clients
      const allUsers = await dbUserService.getUserById(userId);
      broadcastUpdate("USERS_UPDATED", {
        success: true,
        message: "users updated",
        data: allUsers,
      });

      return res.status(200).json({
        success: true,
        message: `user updatetd successfully`,
        data: response,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error`,
      });
    }
  }

  static async deleteUser(req: any, res: any) {
    const { userId } = req.params;
    try {
      if (!userId) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      await dbUserService.deleteUser(userId);

      const allUsers = await dbUserService.getAllUsers();
      broadcastUpdate("USERS_UPDATED", {
        success: true,
        message: "user deleted",
        data: allUsers,
      });

      return res.status(204).json({
        success: true,
        message: `successfully deleted user`,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error occured: ${error}`,
      });
    }
  }

  static async userRegister(req: any, res: any) {
    try {
      const {
        name,
        password,
        gender,
        DoB,
        PoB,
        pendidikan,
        email,
        role,
        token,
        // verificationImage,
      } = req.body;

      if (
        !name ||
        !password ||
        !gender ||
        !DoB ||
        !PoB ||
        !pendidikan ||
        !email ||
        !role ||
        !token
        // !verificationImage
      ) {
        return res.status(400).json({
          success: false,
          message: `All fields are required`,
        });
      }

      if (isWeakPassword(password)) {
        console.log("invalid password");

        return res.status(400).json({
          success: false,
          message: "Password is not valid",
        });
      }

      console.log("valid password");
      console.log("User's role is: ", role);

      const userData: any = await dbUserService.getUserByEmail(email);
      const oldPassword = userData.password;

      const saltRounds = Number(process.env.SALT_ROUNDS);
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      const response: any = await dbUserService.userRegister(
        name,
        hashedPassword,
        gender,
        DoB,
        PoB,
        pendidikan,
        email,
        role,
        // verificationImage,
      );

      console.log(`token: ${token}\nold password: ${oldPassword}`);
      const decoded: any = jwt.verify(token, oldPassword);
      if (decoded) {
        console.log("BROKEN HEREEEEEE");
      }

      const auth = [];

      if (decoded.assignedModules) {
        console.log("mamma mia", decoded.assignedModules);

        for (let i = 0; i < decoded.assignedModules.length; i++) {
          console.log("meow", decoded.assignedModules[i]);
          const name = `module${decoded.assignedModules[i]}auth`;

          if (i == 0) {
            const newObjectThing = { [name]: 1 };
            auth.push(newObjectThing);
          } else {
            const newObjectThing = { [name]: 0 };
            auth.push(newObjectThing);
          }
        }
      }

      console.log("auth thing: ", auth);

      // for (const module of decoded.assignedModules) {
      //   const name = `modul${module}auth`;
      //   auth.push(Object.create({ [name]: 1 }));
      // }

      let newToken;

      if (decoded.assignedModules) {
        newToken = jwt.sign(
          {
            userId: userData.id,
            email: email,
            role: role,
            assignedModules: decoded.assignedModules,
            moduleAuth: auth,
          },
          validatedJWT(),
          { expiresIn: "24h" },
        );
      } else {
        newToken = jwt.sign(
          {
            userId: userData.id,
            email: email,
            role: role,
          },
          validatedJWT(),
          { expiresIn: "24h" },
        );
      }

      const allUsers = await dbUserService.getAllUsers();
      broadcastUpdate("USERS_UPDATED", {
        success: true,
        message: "new user registered",
        data: allUsers,
      });

      return res.status(200).json({
        success: true,
        message: `user successfully update`,
        token: newToken,
        userId: userData.id,
        moduleId: Object.values(auth[0] as Object),
        data: response,
        role: role,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error meow: ${error}`,
      });
    }
  }

  static async getCIFTCount(req: any, res: any) {
    try {
      const count = await dbMiscService.getFinishedCIFTCount();

      return res.status(200).json({
        success: true,
        message: `successfully got count`,
        count: count,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error: ${error}`,
      });
    }
  }

  static async getKostickCount(req: any, res: any) {
    try {
      const count = await dbMiscService.getFinishedKostickCount();

      return res.status(200).json({
        success: true,
        message: `successfully got count`,
        count: count,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `internal server error: ${error}`,
      });
    }
  }

  static async getKeteranganCount(req: any, res: any) {
    const { keterangan } = req.params;
    let DI,
      DS,
      TD = null;
    try {
      if (!keterangan) {
        return res.status(400).json({
          success: false,
          message: "bad request",
        });
      }

      if (keterangan == "Disarankan") {
        DS = await dbMiscService.getKeteranganUsersCount(keterangan);
      } else if (keterangan == "Dipertimbangkan") {
        DI = await dbMiscService.getKeteranganUsersCount(keterangan);
      } else if (keterangan == "Tidak disarankan") {
        TD = await dbMiscService.getKeteranganUsersCount(keterangan);
      } else {
        return res.status(400).json({
          success: false,
          message: "bad request thing",
        });
      }

      return res.status(200).json({
        success: true,
        message: "got keterangan users count",
        count: DI || DS || TD,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to get count",
      });
    }
  }

  static async increaseViolations(req: any, res: any) {
    const { userId } = req.params;
    const { violations } = req.body;

    if (!userId || !violations) {
      return res.status(500).json({
        success: false,
        message: "bad request",
      });
    }

    const results = await dbUserService.increaseUserViolations(
      violations,
      userId,
    );

    return res.status(200).json({
      success: true,
      message: "Succesfully added violations to record",
    });
  }
}
