import {prisma} from "../db/index.js";
import type { CreateUserDto } from "../dto/user/create-user.dto.js";

export async function findByUsername(username: string){
    return prisma.user.findUnique({
        where:{
            username,
        }
    })
}

export async function createUser(user: CreateUserDto){
    return prisma.user.create({
        data: user,
    })
}