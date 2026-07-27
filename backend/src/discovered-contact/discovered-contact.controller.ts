import type { DiscoveredContactResponseDto } from "../dto/discovered-contact/discovered-contact-response.dto.js";
import { getDiscoveredContacts as getDiscoveredContactsService } from "./discovered-contact.service.js";

export async function getDiscoveredContacts(): Promise<DiscoveredContactResponseDto[]> {
    return await getDiscoveredContactsService();
}