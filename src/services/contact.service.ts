import { apiClient } from "@/lib/api-client";
import type { ContactRequest, ContactResponse } from "@/types";

const CONTACT_ENDPOINT = "/contact";

export const contactService = {
  /**
   * Submit a contact inquiry from the landing page.
   * Saves to DB and triggers confirmation + admin notification emails.
   */
  async submit(data: ContactRequest): Promise<ContactResponse> {
    return apiClient.post<ContactResponse>(CONTACT_ENDPOINT, data);
  },
};

