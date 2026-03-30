// src/utils/validate.js

/**
 * Simple field-based form validator.
 *
 * @param {Array<{name, label, required?, isEmail?, min?}>} fields - field descriptors
 * @param {Object} values - current form values
 * @returns {Object} errors map  { fieldName: "error message" }
 *
 * @example
 * const errors = validate(
 *   [{ name: "email", label: "Email", required: true, isEmail: true }],
 *   { email: "bad" }
 * );
 * // → { email: "Valid email required" }
 */
export const validate = (fields, values) => {
  const errors = {};

  fields.forEach(({ name, label, required, min, isEmail }) => {
    const val = values[name];
    const strVal = val?.toString().trim() ?? "";

    if (required && !strVal) {
      errors[name] = `${label} is required`;
      return;
    }

    if (isEmail && strVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(strVal)) {
      errors[name] = "Please enter a valid email address";
      return;
    }

    if (min !== undefined && strVal !== "" && Number(val) < min) {
      errors[name] = `${label} must be at least ${min}`;
    }
  });

  return errors;
};
