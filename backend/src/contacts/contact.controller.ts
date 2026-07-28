import  type { FastifyRequest, FastifyReply } from 'fastify';
import type { CreateContactDto } from '../dto/contact/create-contact.dto.js';
import * as contactService from './contact.service.js';

export async function createContact(request: FastifyRequest<{Body: CreateContactDto}>, reply: FastifyReply){
    const dto = request.body;
    const createdById = request.user.id;
    const contact = await contactService.createContact(dto);
    return reply.status(201).send(contact);
}
