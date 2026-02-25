const Input = ({
  type = 'text',
  label,
  placeholder,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-navy-700 mb-1.5">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        className={`
          w-full px-4 py-3 rounded-lg border bg-white
          text-navy-900 placeholder-navy-500
          focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent
          transition-colors duration-200
          ${error ? 'border-red-500' : 'border-navy-300'}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export default Input;
