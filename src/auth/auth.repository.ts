import {prisma} from "../db/index.js";

export async function findByUsername(username: string){
    return prisma.user.findUnique({
        where:{
            username,
        }
    })
}