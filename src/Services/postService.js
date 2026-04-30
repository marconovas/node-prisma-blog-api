import prisma from "../prisma/prismaClient.js";

export async function posts () {
    try{
        return await prisma.post.findMany({
            include: {
                user: true,
                comments: {
                    include: {
                        user: true
                    }
                }
            }
        });
    } catch(error) {
        console.log(error);
        throw error;
    }
}

export async function create (title, content, userId){
    try{
        return await prisma.post.create({
            data: {
                title,
                content,
                user: {
                    connect: {id: userId}
                }
            }
        })
    } catch (error) {
        console.log(error);
        return null;
    }
}

export async function comment (content, userId, postId) {
    try{
        return await prisma.comment.create({
            data: {
                content,
                user: {
                    connect: { id: userId }
                },
                post: {
                    connect: { id: postId }
                }
            }
        });
    } catch (error) {
        console.log(error);
        throw error;
    }
}