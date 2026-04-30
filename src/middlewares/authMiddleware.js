import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET;

export function authMiddleware (req, res, next){
    const auth = req.headers.authorization;

    if(!auth || !auth.startsWith("Bearer ")){
        return res.status(401).json({
            message: "Token Required"
        });
    }

    const token = auth.split(" ")[1];

    try{
        const decoded = jwt.verify(token, SECRET);
        req.user = decoded;
        next();
    } catch(error) {
        return res.status(403).json({
            message: "Token not valid or expired"
        });
    }
}