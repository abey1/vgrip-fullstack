import type { CreateContactDto } from '../dto/contact/create-contact.dto.js';
import * as contactRepository from './contact.repository.js';

export async function createContact(dto: CreateContactDto){
    const contact = await contactRepository.createContact(dto);
    return contact;
}