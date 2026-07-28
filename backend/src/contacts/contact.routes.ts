import type { FastifyInstance } from 'fastify';
import * as contactController from './contact.controller.js';
import { authenticate } from '../auth/auth.middleware.js';
import type { CreateContactDto } from '../dto/contact/create-contact.dto.js';

export default async function contactRoutes(app: FastifyInstance) {
    app.post<{ Body: CreateContactDto }>(
        '/create-contact',
        { preHandler: [authenticate] },
        contactController.createContact,
    );
}