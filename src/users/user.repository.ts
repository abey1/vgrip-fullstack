import { prisma } from "../db/index.js";

export async function findById(id: string){
    return prisma.user.findUnique({
        where: {
            id,
        },
    })
}