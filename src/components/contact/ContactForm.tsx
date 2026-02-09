"use client";

import { useContactForm } from "@/hooks/useContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Send, CheckCircle2 } from "lucide-react";
import { InterestTypeSelector } from "./InterestTypeSelector";
import { FormInput } from "./FormInput";
import { FormSelect } from "./FormSelect";
import { FormTextarea } from "./FormTextarea";
import { LoadingSpinner } from "./LoadingSpinner";

const HOTEL_SIZE_OPTIONS = [
  { value: "", label: "Select..." },
  { value: "1-30", label: "1 – 30 rooms" },
  { value: "31-100", label: "31 – 100 rooms" },
  { value: "101-250", label: "101 – 250 rooms" },
  { value: "251-500", label: "251 – 500 rooms" },
  { value: "500+", label: "500+ rooms" },
];

export function ContactForm() {
  const {
    formData,
    isLoading,
    isSubmitted,
    error,
    fieldErrors,
    handleChange,
    setInterestType,
    handleSubmit,
  } = useContactForm();

  return (
    <div className="lg:col-span-3">
      <SectionHeading
        title="Send us a message"
        subtitle="Fill out the form below and our team will get back to you within 24 hours."
        centered={false}
      />

      {isSubmitted ? (
        <SuccessMessage />
      ) : (
        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <InterestTypeSelector
            value={formData.type}
            onChange={setInterestType}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <FormInput
              id="firstName"
              name="firstName"
              label="First Name *"
              placeholder="John"
              value={formData.firstName}
              onChange={handleChange}
              required
              error={fieldErrors.firstName}
            />
            <FormInput
              id="lastName"
              name="lastName"
              label="Last Name *"
              placeholder="Doe"
              value={formData.lastName}
              onChange={handleChange}
              required
              error={fieldErrors.lastName}
            />
          </div>

          <FormInput
            id="email"
            name="email"
            label="Work Email *"
            type="email"
            placeholder="john@hotel.com"
            value={formData.email}
            onChange={handleChange}
            required
            error={fieldErrors.email}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <FormInput
              id="company"
              name="company"
              label="Hotel / Company"
              placeholder="Grand Hotel"
              value={formData.company}
              onChange={handleChange}
              error={fieldErrors.company}
            />
            <FormInput
              id="phone"
              name="phone"
              type="tel"
              label="Phone Number"
              placeholder="+1 (555) 123-4567"
              value={formData.phone}
              onChange={handleChange}
              error={fieldErrors.phone}
            />
          </div>

          <FormSelect
            id="hotelSize"
            name="hotelSize"
            label="Number of Rooms"
            value={formData.hotelSize}
            onChange={handleChange}
            options={HOTEL_SIZE_OPTIONS}
            error={fieldErrors.hotelSize}
          />

          <FormTextarea
            id="message"
            name="message"
            label="Message"
            placeholder="Tell us about your hotel and what you're looking for..."
            value={formData.message}
            onChange={handleChange}
            rows={4}
            error={fieldErrors.message}
          />

          {/* General error banner (shown for non-field errors or as summary) */}
          {error && !hasFieldErrors(fieldErrors) && (
            <div
              className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-600"
              role="alert"
            >
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <LoadingSpinner />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <Send className="w-4 h-4" />
              </>
            )}
          </Button>
        </form>
      )}
    </div>
  );
}

function SuccessMessage() {
  return (
    <div className="mt-10 bg-emerald-50 border border-emerald-200 rounded-2xl p-10 text-center">
      <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
      <h3 className="text-2xl font-bold text-navy-900 mb-2">Thank you!</h3>
      <p className="text-gray-600">
        Your message has been received. Our team will contact you within 24 hours.
      </p>
    </div>
  );
}

/** Returns true if there is at least one field-level error. */
function hasFieldErrors(errors: Record<string, string>): boolean {
  return Object.keys(errors).length > 0;
}
