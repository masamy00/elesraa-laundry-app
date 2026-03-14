import { AddressData, SignUpForm } from "@/types";

export const checkIfEmpty = (value: string | undefined) => {
  return !value || value.trim() === "";
};

export function isValidEgyptPhoneNumber(phone: string): boolean {
  const egyptPhoneRegex = /^(?:\+20|0)?1[0125][0-9]{8}$/;
  return egyptPhoneRegex.test(phone);
}

export function isInvalidPassword(password: string): boolean {
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const isTooShort = password.length < 8;

  return !hasLetter || !hasNumber || isTooShort;
}

export const validateAddressForm = (formData: AddressData) => {
  const errors: AddressData = {};
  if (checkIfEmpty(formData.name)) {
    errors.name = "fieldIsRequired";
  }
  if (checkIfEmpty(formData.building)) {
    errors.building = "fieldIsRequired";
  }
  if (checkIfEmpty(formData.floor)) {
    errors.floor = "fieldIsRequired";
  }
  if (checkIfEmpty(formData.apartment_no)) {
    errors.apartment_no = "fieldIsRequired";
  }
  if (checkIfEmpty(formData.location_url) || formData.location_url === " ") {
    errors.location_url = "fieldIsRequired";
  }
  // console.log(`errors = ${JSON.stringify(errors)}`);
  return Object.keys(errors).length > 0 ? errors : undefined;
};

export const validateSignUpForm = (formData: SignUpForm) => {
  const errors: SignUpForm = {};
  if (checkIfEmpty(formData.firstName)) {
    errors.firstName = "fieldIsRequired";
  }
  if (checkIfEmpty(formData.lastName)) {
    errors.lastName = "fieldIsRequired";
  }
  if (checkIfEmpty(formData.phone)) {
    errors.phone = "fieldIsRequired";
  } else if (!isValidEgyptPhoneNumber(formData.phone!)) {
    errors.phone = "invalidPhone";
  }
  if (checkIfEmpty(formData.password)) {
    errors.password = "fieldIsRequired";
  } else if (isInvalidPassword(formData.password!)) {
    errors.password = "invalidNewPassword";
  }
  if (checkIfEmpty(formData.confirmPassword)) {
    errors.confirmPassword = "fieldIsRequired";
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = "passwordNotMatch";
  }
  return Object.keys(errors).length > 0 ? errors : undefined;
};
