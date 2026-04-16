export const validate = (form: any) => {
  const errors: any = {};
  
  // Requirement: No free email providers
  const freeProviders = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com'];
  const domain = form.email.split('@')[1];

  if (!form.email.includes("@") || !form.email.includes(".")) {
    errors.email = "Enter a valid email address";
  } else if (freeProviders.includes(domain?.toLowerCase())) {
    errors.email = "Please use your official business email address";
  }

  if (form.businessName.length < 2) {
    errors.businessName = "Business name is required";
  }

  // Requirement: Password complexity
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (!passwordRegex.test(form.password)) {
    errors.password = "Min 8 chars, must include uppercase, lowercase, and a number";
  }

  if (form.password !== form.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!form.phone.startsWith("+") || form.phone.length < 10) {
    errors.phone = "Include country code (e.g., +91)";
  }

  return errors;
};