export const contactLimits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  subject: { min: 3, max: 150 },
  message: { min: 20, max: 5000 },
} as const;

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactValues = Record<ContactField, string>;

export type ContactErrors = Partial<Record<ContactField, string>>;

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message: string;
  errors?: ContactErrors;
  values?: ContactValues;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: ContactField, raw: string): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "name":
      if (!value) return "Please enter your name.";
      if (value.length < contactLimits.name.min) return "Name must be at least 2 characters.";
      if (value.length > contactLimits.name.max) return "Name must be 100 characters or fewer.";
      return;
    case "email":
      if (!value) return "Please enter your email address.";
      if (value.length > contactLimits.email.max || !EMAIL_PATTERN.test(value))
        return "Please enter a valid email address.";
      return;
    case "subject":
      if (!value) return "Please enter a subject.";
      if (value.length < contactLimits.subject.min) return "Subject must be at least 3 characters.";
      if (value.length > contactLimits.subject.max) return "Subject must be 150 characters or fewer.";
      return;
    case "message":
      if (!value) return "Please enter a message.";
      if (value.length < contactLimits.message.min)
        return `Message must be at least ${contactLimits.message.min} characters.`;
      if (value.length > contactLimits.message.max)
        return `Message must be ${contactLimits.message.max} characters or fewer.`;
      return;
  }
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  (Object.keys(values) as ContactField[]).forEach((field) => {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  });
  return errors;
}
