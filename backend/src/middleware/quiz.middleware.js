import jwt from "jsonwebtoken";
// Dynamic auth based on quizId
export const authorizeQuizDynamic = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const { quizId } = req.params;
    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: "No authorization header provided",
        });
    }
    const token = authHeader.startsWith("Bearer ")
        ? authHeader.slice(7)
        : authHeader;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "No token provided",
        });
    }
    jwt.verify(token, "ourSecretKey", function (err, decoded) {
        if (err) {
            console.log(err);
            return res.status(401).json({
                success: false,
                message: `Invalid or expired token: ${err.message}`,
            });
        }
        let requiredModule;
        if (quizId === "1") {
            requiredModule = "modul1";
        }
        else if (quizId === "2") {
            requiredModule = "modul2";
        }
        else {
            return res.status(400).json({
                success: false,
                message: "Invalid quiz ID. Must be 1 or 2.",
            });
        }
        const permissionKey = `${requiredModule}Auth`;
        if (decoded[permissionKey] !== 1) {
            return res.status(403).json({
                success: false,
                message: `You don't have permission to access ${requiredModule}. Please complete the previous module first.`,
            });
        }
        req.user = decoded;
        req.quizModule = requiredModule;
        next();
    });
};
// Keep the original exports for backward compatibility
export const authorizeModul1 = (req, res, next) => {
    req.params.quizId = "1";
    return authorizeQuizDynamic(req, res, next);
};
export const authorizeModul2 = (req, res, next) => {
    req.params.quizId = "2";
    return authorizeQuizDynamic(req, res, next);
};
export default authorizeQuizDynamic;
