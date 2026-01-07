import jwt from "jsonwebtoken";

// Dynamic authorization based on quizId
export const authorizeQuizDynamic = (req: any, res: any, next: any) => {
  const authHeader = req.headers["authorization"];
  const { quizId } = req.params;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "No authorization header provided",
    });
  }

  // Extract token from "Bearer TOKEN" format
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : authHeader;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "No token provided",
    });
  }

  // Verify the token (this also decodes it)
  jwt.verify(token, "ourSecretKey", function (err: any, decoded: any) {
    if (err) {
      console.log(err);
      return res.status(401).json({
        success: false,
        message: `Invalid or expired token: ${err.message}`,
      });
    }

    // Determine which module based on quizId
    // quizId "1" = modul1, quizId "2" = modul2
    let requiredModule: string;

    if (quizId === "1") {
      requiredModule = "modul1";
    } else if (quizId === "2") {
      requiredModule = "modul2";
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID. Must be 1 or 2.",
      });
    }

    // Check permission for the required module
    const permissionKey = `${requiredModule}Auth`;
    if (decoded[permissionKey] !== 1) {
      return res.status(403).json({
        success: false,
        message: `You don't have permission to access ${requiredModule}. Please complete the previous module first.`,
      });
    }

    // Attach decoded token to request for use in next middleware/controller
    req.user = decoded;
    req.quizModule = requiredModule; // Optional: attach module info
    next();
  });
};

// Keep the original exports for backward compatibility
export const authorizeModul1 = (req: any, res: any, next: any) => {
  req.params.quizId = "1";
  return authorizeQuizDynamic(req, res, next);
};

export const authorizeModul2 = (req: any, res: any, next: any) => {
  req.params.quizId = "2";
  return authorizeQuizDynamic(req, res, next);
};

export default authorizeQuizDynamic;
