export const ADMIN = {
  name: "EventMuse Admin",
  email: "admin@eventmuse.com",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function checkEmail(email, errors) {
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
}

export function validateLogin({ email, password }) {
  const errors = {};
  checkEmail(email, errors);
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
}

export function validateRegister({ name, email, password, confirmPassword, agree }) {
  const errors = {};
  if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  checkEmail(email, errors);
  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }
  if (!confirmPassword) {
    errors.confirmPassword = "Confirm your password";
  } else if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }
  if (!agree) {
    errors.agree = "Accept the Terms & Conditions to continue";
  }
  return errors;
}

export function validateTip({ title, tip }) {
  const errors = {};
  if (title.trim().length < 2) {
    errors.title = "Title must be at least 2 characters";
  } else if (title.trim().length > 100) {
    errors.title = "Title must be at most 100 characters";
  }
  if (tip.trim().length < 5) {
    errors.tip = "Tip must be at least 5 characters";
  } else if (tip.trim().length > 500) {
    errors.tip = "Tip must be at most 500 characters";
  }
  return errors;
}
