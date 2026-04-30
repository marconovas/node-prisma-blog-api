import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UserService from "../services/userService.js";

const SECRET = process.env.JWT_SECRET;

export async function createUser (req, res) {
    try{
        const { name, email, password } = req.body;
    
        if(!name || !email || !password){
            return res.status(400).json({
                message: "Missing data."
            });
        }
    
        const hashedPassword = await bcrypt.hash(password, 10);
    
        await UserService.create({
            name,
            email,
            password: hashedPassword
        });
    
        res.json({ message: "User created." });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server Error."
        });
    }
}

export async function login (req, res) {
    const { email, password } = req.body;

    const user = await UserService.findByEmail(email);

    if(!user){
        return res.status(401).json({
            message: "Credentials not valid."
        });
    }

    const valid = await bcrypt.compare(password, user.password);

    if(!valid){
        return res.status(401).json({
            message: "Invalid credentials."
        });
    }

    //Token
    const token = jwt.sign(
        { userId: user.id },
        SECRET,
        { expiresIn: '1h' }
    );

    res.json({ token });
}

export async function findById (req, res) {
    try{
        const userId = parseInt(req.params.id);
    
        const user = await UserService.findById(userId); 
    
        if(!user){
            return res.status(404).json({
                message: "User not found."
            });
        }
    
        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: "Server Error."
        });
    }
}