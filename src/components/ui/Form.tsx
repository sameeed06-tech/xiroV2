import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./Form.module.css";

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
};

/** Label, hint and error wrapper shared by every form control. */
export function Field({ id, label, hint, error, optional, children }: FieldProps) {
  return (
    <div className={styles.field} data-invalid={error ? "true" : undefined}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, hint?: string, error?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

type InputProps = Omit<ComponentPropsWithoutRef<"input">, "id"> & Omit<FieldProps, "children">;

export function TextInput({ id, label, hint, error, optional, className, ...rest }: InputProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} optional={optional}>
      <input
        id={id}
        className={[styles.control, className].filter(Boolean).join(" ")}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        required={!optional}
        {...rest}
      />
    </Field>
  );
}

type TextAreaProps = Omit<ComponentPropsWithoutRef<"textarea">, "id"> & Omit<FieldProps, "children">;

export function TextArea({ id, label, hint, error, optional, className, rows = 4, ...rest }: TextAreaProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} optional={optional}>
      <textarea
        id={id}
        rows={rows}
        className={[styles.control, styles.textarea, className].filter(Boolean).join(" ")}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        required={!optional}
        {...rest}
      />
    </Field>
  );
}

type SelectProps = Omit<ComponentPropsWithoutRef<"select">, "id"> &
  Omit<FieldProps, "children"> & { options: { value: string; label: string }[]; placeholder?: string };

export function Select({ id, label, hint, error, optional, options, placeholder, className, ...rest }: SelectProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} optional={optional}>
      <div className={styles.selectWrap}>
        <select
          id={id}
          className={[styles.control, styles.select, className].filter(Boolean).join(" ")}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          required={!optional}
          defaultValue={placeholder ? "" : undefined}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className={styles.selectIcon} size={18} aria-hidden="true" />
      </div>
    </Field>
  );
}

type CheckProps = Omit<ComponentPropsWithoutRef<"input">, "id" | "type"> & {
  id: string;
  label: ReactNode;
  type?: "checkbox" | "radio";
};

/** Checkbox or radio with a 44px touch row. */
export function Check({ id, label, type = "checkbox", className, ...rest }: CheckProps) {
  return (
    <label htmlFor={id} className={[styles.check, className].filter(Boolean).join(" ")}>
      <input id={id} type={type} className={type === "radio" ? styles.radio : styles.checkbox} {...rest} />
      <span>{label}</span>
    </label>
  );
}
