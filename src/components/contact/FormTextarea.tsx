interface FormTextareaProps {
  id: string;
  name: string;
  label: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
  error?: string;
}

export function FormTextarea({
  id,
  name,
  label,
  placeholder,
  value,
  onChange,
  rows = 4,
  error,
}: FormTextareaProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy-900 mb-2">
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-3 rounded-xl border outline-none transition-all text-sm resize-none ${
          error
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
            : "border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
        }`}
        placeholder={placeholder}
      />
      {error && (
        <p className="mt-1.5 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}
