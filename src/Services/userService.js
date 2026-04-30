import prisma from "../Prisma/prismaClient.js";

class UserService {
    static async create(data){
        return await prisma.user.create({data});
    }

    static async findById(id){
        return await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                email: true
            }
        });
    }
}

export default UserService;