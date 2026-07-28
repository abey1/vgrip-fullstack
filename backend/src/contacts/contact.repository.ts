import type { CreateContactDto } from '../dto/contact/create-contact.dto.js';
import { prisma } from '../db/index.js';

export async function createContact(dto: CreateContactDto){
    const contact = await prisma.discoveredContact.create({
        data: dto,
    });
    return contact;
}
