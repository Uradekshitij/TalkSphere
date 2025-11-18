import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

const authUserMiddleware = async (req, res, next) => {
    const token = req.cookies.token;
    if(!token) {
        return res.status(401).json({message: "Unauthorized User, login first!"});
    }
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({message: "Invalid token!"});
    }
}

export default authUserMiddleware