const authorizeRole = (roles) => {
    return (req, res, next) => {
        console.log("user request in middleware:", req);
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Forbidden: role salah"
            });
        }
        next();
    };
};
export default authorizeRole;
