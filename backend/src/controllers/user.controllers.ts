import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { broadcastUpdate } from "../server/index";
import { isString } from "util";
import { dbUserService } from "../services/database/db.user.service";
import { dbClientsService } from "../services/database/db.clients.service";
import { dbPositionsService } from "../services/database/db.positions.service";
import { dbMiscService } from "../services/database/db.misc.service";
import tokenSender from "../config/tokenSender";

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

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: `bad request`,
        });
      }

      if (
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

      // Broadcast user deletion to all connected clients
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
      const { name, password, gender, DoB, pendidikan, email, role } = req.body;

      if (
        !name ||
        !password ||
        !gender ||
        !DoB ||
        !pendidikan ||
        !email ||
        !role
      ) {
        return res.status(400).json({
          success: false,
          message: `All fields are required`,
        });
      }

      const userData: any = await dbUserService.getUserByEmail(email);

      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      const response: any = await dbUserService.userRegister(
        name,
        hashedPassword,
        gender,
        DoB,
        pendidikan,
        email,
        role,
      );

      const token = jwt.sign(
        {
          userId: userData.id,
          email: email,
          role: userData.role,
          modul1Auth: 1,
          modul2Auth: 0,
        },
        process.env.JWT_SECRET || "ourSecretKey",
        { expiresIn: "24h" },
      );

      // Broadcast new user registration to all connected clients
      const allUsers = await dbUserService.getAllUsers();
      broadcastUpdate("USERS_UPDATED", {
        success: true,
        message: "new user registered",
        data: allUsers,
      });

      return res.status(200).json({
        success: true,
        message: `user successfully update`,
        token: token,
        userId: userData.id,
        data: response,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error: ${error}`,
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
      if (!keterangan || !isString(keterangan)) {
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

  // static async updateProfileImage(req: any, res: any) {
  //   const { userId } = req.params;
  //   const { profileImage } = req.body;
  //   try {
  //     if (!userId || !profileImage) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "bad request",
  //       });
  //     }

  //     const results = await dbUserService.updateProfileImage(
  //       userId,
  //       profileImage
  //     );

  //     // Broadcast user deletion to all connected clients
  //     const user = await dbUserService.getUserById(userId);
  //     broadcastUpdate("USERS_UPDATED", {
  //       success: true,
  //       message: "user updated",
  //       data: user,
  //     });

  //     return res.status(200).json({
  //       success: true,
  //       message: "profile updated",
  //       data: results,
  //     });
  //   } catch (error) {
  //     return res.status(400).json({
  //       success: false,
  //       message: "bad request",
  //     });
  //   }
  // }
}
