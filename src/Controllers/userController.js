import bcrypt from "bcrypt";
import UserService from "../Services/userService.js";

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