interface FormFieldProps {
  id: string
  label: string
  value: string
  type?: string
  error?: string
  onChange: (value: string) => void
  onBlur: () => void
}

function FormField({ id, label, value, type = 'text', error, onChange, onBlur }: FormFieldProps) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={error ? true : false}
      />
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  )
}

export default FormField