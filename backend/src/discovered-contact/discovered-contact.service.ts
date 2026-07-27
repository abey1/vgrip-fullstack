import type { CreateDiscoveredContactDto } from "../dto/discovered-contact/create-discovered-contact.dto.js";
import type { DiscoveredContactResponseDto } from "../dto/discovered-contact/discovered-contact-response.dto.js";
import type { UpdateDiscoveredContactDto } from "../dto/discovered-contact/update-discovered-contact.dto.js";
import { createDiscoveredContact } from "./discovered-contact.repository.js";
import { updateDiscoveredContact } from "./discovered-contact.repository.js";
import { getDiscoveredContacts as getDiscoveredContactsRepository } from "./discovered-contact.repository.js";

export async function createDiscoveredContactService(createDiscoveredContactDto: CreateDiscoveredContactDto): Promise<DiscoveredContactResponseDto> {
    return createDiscoveredContact(createDiscoveredContactDto);
}

export async function updateDiscoveredContactService(id: string, updateDiscoveredContactDto: UpdateDiscoveredContactDto): Promise<DiscoveredContactResponseDto> {
    return updateDiscoveredContact(id, updateDiscoveredContactDto);
}

export async function getDiscoveredContacts(): Promise<DiscoveredContactResponseDto[]> {
    return getDiscoveredContactsRepository();
}
