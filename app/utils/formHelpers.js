// ─── Form step configuration ───────────────────────────────────────────────────
export const FORM_STEPS = [
  {
    id: 0,
    label: 'Personal',
    title: 'Personal Information',
    description: 'Tell us about yourself',
    icon: '👤',
  },
  {
    id: 1,
    label: 'Contact',
    title: 'Contact Information',
    description: 'How can we reach you?',
    icon: '📞',
  },
  {
    id: 2,
    label: 'Address',
    title: 'Address Information',
    description: 'Where are you located?',
    icon: '📍',
  },
  {
    id: 3,
    label: 'Account',
    title: 'Account Setup',
    description: 'Create your secure account',
    icon: '🔐',
  },
  {
    id: 4,
    label: 'Review',
    title: 'Review & Submit',
    description: 'Confirm your information',
    icon: '✅',
  },
];

// ─── Initial form values ───────────────────────────────────────────────────────
export const INITIAL_VALUES = {
  // Step 1 — Personal
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  gender: '',
  bio: '',

  // Step 2 — Contact
  email: '',
  phone: '',
  alternatePhone: '',
  website: '',

  // Step 3 — Address
  street: '',
  aptUnit: '',
  city: '',
  state: '',
  zipCode: '',
  country: '',

  // Step 4 — Account
  username: '',
  password: '',
  confirmPassword: '',
  agreeToTerms: false,
  subscribeNewsletter: true,
};

// ─── Dummy/demo data for pre-filling ──────────────────────────────────────────
export const DEMO_DATA = {
  firstName: 'Ali',
  lastName: 'Khan',
  dateOfBirth: '1995-06-15',
  gender: 'male',
  bio: 'Software developer with a passion for building beautiful UIs.',
  email: 'ali.khan@example.com',
  phone: '03001234567',
  alternatePhone: '',
  website: 'https://alikhan.dev',
  street: 'Main Boulevard, Gulberg III',
  aptUnit: 'Apt 4B',
  city: 'Lahore',
  state: 'Punjab',
  zipCode: '54000',
  country: 'Pakistan',
  username: 'alikhan95',
  password: '',
  confirmPassword: '',
  agreeToTerms: false,
  subscribeNewsletter: true,
};

// ─── Country list ──────────────────────────────────────────────────────────────
export const COUNTRIES = [
  'Pakistan',
];

// ─── PK Provinces ──────────────────────────────────────────────────────────────
export const PK_PROVINCES = [
  'Punjab',
  'Sindh',
  'Khyber Pakhtunkhwa',
  'Balochistan',
  'Islamabad Capital Territory',
  'Gilgit-Baltistan',
  'Azad Kashmir'
];

// ─── PK Major Cities ───────────────────────────────────────────────────────────
export const PK_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Other'
];

// ─── Gender options ───────────────────────────────────────────────────────────
export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'non-binary', label: 'Non-binary' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
export const formatDate = (dateStr) => {
  if (!dateStr) return 'Not provided';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

export const maskPassword = (password) => {
  if (!password) return '';
  return '•'.repeat(password.length);
};

export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, ' ');
};
