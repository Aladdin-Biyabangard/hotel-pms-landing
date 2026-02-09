import type { ContactInterestType } from "@/types";

const INTEREST_OPTIONS: { value: ContactInterestType; label: string }[] = [
  { value: "demo", label: "Demo" },
  { value: "trial", label: "Free Trial" },
  { value: "pricing", label: "Pricing" },
  { value: "other", label: "Other" },
];

interface InterestTypeSelectorProps {
  value: ContactInterestType;
  onChange: (type: ContactInterestType) => void;
}

export function InterestTypeSelector({ value, onChange }: InterestTypeSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-navy-900 mb-2">
        I&apos;m interested in
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {INTEREST_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
              value === option.value
                ? "bg-brand-600 text-white border-brand-600"
                : "bg-white text-gray-600 border-gray-200 hover:border-brand-300"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

