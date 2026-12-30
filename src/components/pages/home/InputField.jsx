function InputField({
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  min,
  required = false,
}) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      min={min}
      required={required}
      className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 outline-none transition focus:border-teal-600"
    />
  );
}

export default InputField;