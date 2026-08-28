import { isValidUsername } from "6pp";

export const nameValidator = (name) => {
  if (!name || name.trim() === "") {
    return { isValid: false, errorMessage: "Name is required" };
  }
  if (name.trim().length < 2) {
    return {
      isValid: false,
      errorMessage: "Name must be at least 2 characters long",
    };
  }
  if (name.trim().length > 50) {
    return { isValid: false, errorMessage: "Name cannot exceed 50 characters" };
  }
  if (!/^[a-zA-Z\s'-]+$/.test(name)) {
    return {
      isValid: false,
      errorMessage:
        "Name can only contain letters, spaces, hyphens, and apostrophes",
    };
  }
  return { isValid: true, errorMessage: "" };
};

export const usernameValidator = (username) => {
  if (!username || username.trim() === "") {
    return { isValid: false, errorMessage: "Username is required" };
  }

  const result = isValidUsername(username);
  if (result && !result.isValid) {
    return {
      isValid: false,
      errorMessage: result.errorMessage || "Invalid username",
    };
  }

  if (username.length < 3) {
    return {
      isValid: false,
      errorMessage: "Username must be at least 3 characters",
    };
  }
  if (username.length > 20) {
    return {
      isValid: false,
      errorMessage: "Username cannot exceed 20 characters",
    };
  }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return {
      isValid: false,
      errorMessage:
        "Username can only contain letters, numbers, and underscores",
    };
  }

  return { isValid: true, errorMessage: "" };
};

export const emailValidator = (email) => {
  if (!email || email.trim() === "") {
    return { isValid: false, errorMessage: "Email is required" };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      isValid: false,
      errorMessage: "Please enter a valid email address",
    };
  }
  return { isValid: true, errorMessage: "" };
};

export const passwordValidator = (password) => {
  if (!password || password.trim() === "") {
    return { isValid: false, errorMessage: "Password is required" };
  }
  if (password.length < 6) {
    return {
      isValid: false,
      errorMessage: "Password must be at least 6 characters long",
    };
  }
  if (!/[A-Z]/.test(password)) {
    return {
      isValid: false,
      errorMessage: "Password must contain at least one uppercase letter",
    };
  }
  if (!/[a-z]/.test(password)) {
    return {
      isValid: false,
      errorMessage: "Password must contain at least one lowercase letter",
    };
  }
  if (!/[0-9]/.test(password)) {
    return {
      isValid: false,
      errorMessage: "Password must contain at least one number",
    };
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return {
      isValid: false,
      errorMessage: "Password must contain at least one special character",
    };
  }
  return { isValid: true, errorMessage: "" };
};
