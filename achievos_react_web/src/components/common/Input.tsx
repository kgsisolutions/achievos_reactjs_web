import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { IconAlert } from './Icons'

type FieldProps = {
  label: string
  htmlFor: string
  error?: string
  hint?: string
  optional?: boolean
  full?: boolean
  children: ReactNode
}

/** Label + control + error/hint wrapper used by every form field. */
export function Field({ label, htmlFor, error, hint, optional, full, children }: FieldProps) {
  return (
    <div className={`ui-field${error ? ' has-error' : ''}${full ? ' ui-field--full' : ''}`}>
      <label htmlFor={htmlFor} className="ui-field__label">
        {label}
        {optional && <span className="ui-field__optional">Optional</span>}
      </label>
      {children}
      {error ? (
        <p className="ui-field__error" id={`${htmlFor}-error`}>
          <IconAlert size={14} /> {error}
        </p>
      ) : hint ? (
        <p className="ui-field__hint">{hint}</p>
      ) : null}
    </div>
  )
}

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & { icon?: ReactNode; invalid?: boolean }

export function TextInput({ icon, invalid, className = '', ...props }: TextInputProps) {
  return (
    <div className={`ui-input${icon ? ' ui-input--icon' : ''}`}>
      {icon && <span className="ui-input__icon">{icon}</span>}
      <input
        className={className}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={invalid && props.id ? `${props.id}-error` : undefined}
        {...props}
      />
    </div>
  )
}

type SelectInputProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> & {
  options: { value: string; label: string }[]
  placeholder?: string
  invalid?: boolean
}

export function SelectInput({ options, placeholder, invalid, className = '', value, ...props }: SelectInputProps) {
  return (
    <select
      className={`ui-select${value === '' ? ' is-empty' : ''}${className ? ` ${className}` : ''}`}
      value={value}
      aria-invalid={invalid ? true : undefined}
      aria-describedby={invalid && props.id ? `${props.id}-error` : undefined}
      {...props}
    >
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  )
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }

export function TextArea({ invalid, className = '', ...props }: TextAreaProps) {
  return (
    <textarea
      className={`ui-textarea${className ? ` ${className}` : ''}`}
      aria-invalid={invalid ? true : undefined}
      aria-describedby={invalid && props.id ? `${props.id}-error` : undefined}
      {...props}
    />
  )
}

export default TextInput
