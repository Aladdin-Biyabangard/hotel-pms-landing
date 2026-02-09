"use client";

import { useState, useCallback } from "react";
import { contactService } from "@/services/contact.service";
import { ApiException } from "@/types";
import type { ContactInterestType } from "@/types";

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  phone: string;
  hotelSize: string;
  message: string;
  type: ContactInterestType;
}

const INITIAL_FORM_DATA: ContactFormData = {
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  phone: "",
  hotelSize: "",
  message: "",
  type: "demo",
};

export interface UseContactFormReturn {
  formData: ContactFormData;
  isLoading: boolean;
  isSubmitted: boolean;
  error: string | null;
  fieldErrors: Record<string, string>;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => void;
  setInterestType: (type: ContactInterestType) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
}

export function useContactForm(): UseContactFormReturn {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_DATA);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));

      // Clear field-level error when user starts typing
      setFieldErrors((prev) => {
        if (prev[name]) {
          const next = { ...prev };
          delete next[name];
          return next;
        }
        return prev;
      });
    },
    [],
  );

  const setInterestType = useCallback((type: ContactInterestType) => {
    setFormData((prev) => ({ ...prev, type }));

    // Clear type field error
    setFieldErrors((prev) => {
      if (prev.type) {
        const next = { ...prev };
        delete next.type;
        return next;
      }
      return prev;
    });
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setIsLoading(true);
      setError(null);
      setFieldErrors({});

      try {
        await contactService.submit({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          company: formData.company || null,
          phone: formData.phone || null,
          hotelSize: formData.hotelSize || null,
          message: formData.message || null,
          type: formData.type,
        });

        setIsSubmitted(true);
      } catch (err) {
        if (err instanceof ApiException) {
          // If validation error with per-field errors, populate fieldErrors
          if (err.isValidationError && err.fieldErrors) {
            setFieldErrors(err.fieldErrors);
          }
          setError(err.message);
        } else {
          setError("Failed to send message. Please try again later.");
        }
      } finally {
        setIsLoading(false);
      }
    },
    [formData],
  );

  return {
    formData,
    isLoading,
    isSubmitted,
    error,
    fieldErrors,
    handleChange,
    setInterestType,
    handleSubmit,
  };
}
