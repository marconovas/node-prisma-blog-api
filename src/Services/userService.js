import prisma from "../prisma/prismaClient.js";

class UserService {
    static async create(data){
        return await prisma.user.create({data});
    }

    static async findByEmail(email){
        return await prisma.user.findUnique({
            where: { email }
        });
    }
}

export default UserService;