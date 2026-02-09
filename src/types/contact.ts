export type ContactInterestType = "demo" | "trial" | "pricing" | "other";

export interface ContactRequest {
  firstName: string;
  lastName: string;
  email: string;
  company: string | null;
  phone: string | null;
  hotelSize: string | null;
  message: string | null;
  type: ContactInterestType;
}

export interface ContactResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  company: string | null;
  phone: string | null;
  hotelSize: string | null;
  message: string | null;
  type: string;
  status: string;
  createdAt: string;
}

