function ContactInput({
  label,
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  required = false,
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-[3px] text-slate-700">
        {label}
      </label>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-xl border border-slate-200 bg-white p-4 outline-none transition focus:border-teal-700"
      />
    </div>
  );
}

export default ContactInput;