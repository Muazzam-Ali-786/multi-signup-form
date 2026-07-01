import * as Yup from 'yup';

// ─── Step 1: Personal Information ─────────────────────────────────────────────
export const personalSchema = Yup.object({
  firstName: Yup.string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be at most 50 characters')
    .matches(/^[a-zA-Z\s'-]+$/, 'First name can only contain letters, spaces, hyphens, and apostrophes')
    .required('First name is required'),
  lastName: Yup.string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be at most 50 characters')
    .matches(/^[a-zA-Z\s'-]+$/, 'Last name can only contain letters, spaces, hyphens, and apostrophes')
    .required('Last name is required'),
  dateOfBirth: Yup.date()
    .max(new Date(Date.now() - 18 * 365.25 * 24 * 60 * 60 * 1000), 'You must be at least 18 years old')
    .required('Date of birth is required'),
  gender: Yup.string()
    .oneOf(['male', 'female', 'non-binary', 'prefer-not-to-say'], 'Please select a valid gender')
    .required('Gender is required'),
  bio: Yup.string().max(300, 'Bio must be at most 300 characters'),
});

// ─── Step 2: Contact Information ──────────────────────────────────────────────
export const contactSchema = Yup.object({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email address is required'),
  phone: Yup.string()
    .matches(
      /^(0|\+92)[0-9]{9,10}$/,
      'Please enter a valid Pakistani phone number (e.g., 03001234567 or +923001234567)'
    )
    .required('Phone number is required'),
  alternatePhone: Yup.string()
    .matches(
      /^(0|\+92)[0-9]{9,10}$/,
      'Please enter a valid Pakistani alternate phone number'
    )
    .nullable(),
  website: Yup.string()
    .url('Please enter a valid URL (include https://)')
    .nullable(),
});

// ─── Step 3: Address Information ──────────────────────────────────────────────
export const addressSchema = Yup.object({
  street: Yup.string()
    .min(3, 'Street address must be at least 3 characters')
    .max(100, 'Street address is too long')
    .required('Street address is required'),
  aptUnit: Yup.string().max(20, 'Apt/Unit is too long').nullable(),
  city: Yup.string()
    .required('City is required'),
  state: Yup.string().required('Province is required'),
  zipCode: Yup.string()
    .matches(/^[0-9]{5}$/, 'Pakistani ZIP / Postal code must be exactly 5 digits')
    .required('ZIP / Postal code is required'),
  country: Yup.string().required('Country is required'),
});

// ─── Step 4: Account Information ──────────────────────────────────────────────
export const accountSchema = Yup.object({
  username: Yup.string()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must be at most 30 characters')
    .matches(/^[a-zA-Z0-9_.-]+$/, 'Username can only contain letters, numbers, underscores, dots, and hyphens')
    .required('Username is required'),
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/[0-9]/, 'Password must contain at least one number')
    .matches(/[@$!%*?&#^()_+=[\]{}|;:'",.<>/\\`~-]/, 'Password must contain at least one special character')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords do not match')
    .required('Please confirm your password'),
  agreeToTerms: Yup.boolean()
    .oneOf([true], 'You must accept the terms and conditions')
    .required('You must accept the terms and conditions'),
  subscribeNewsletter: Yup.boolean(),
});

// ─── All schemas in order ──────────────────────────────────────────────────────
export const stepSchemas = [
  personalSchema,
  contactSchema,
  addressSchema,
  accountSchema,
];

// ─── Password strength calculator ─────────────────────────────────────────────
export const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: '', color: '#444' };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[@$!%*?&#^()_+=[\]{}|;:'",.<>/\\`~-]/.test(password)) score++;

  const levels = [
    { score: 0, label: '', color: '#444' },
    { score: 1, label: 'Very Weak', color: '#f44336' },
    { score: 2, label: 'Weak', color: '#ff9800' },
    { score: 3, label: 'Fair', color: '#ffc107' },
    { score: 4, label: 'Good', color: '#8bc34a' },
    { score: 5, label: 'Strong', color: '#4caf50' },
    { score: 6, label: 'Very Strong', color: '#2196f3' },
  ];

  return levels[Math.min(score, 6)];
};
