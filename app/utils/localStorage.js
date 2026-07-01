// ─── Safe localStorage helpers ────────────────────────────────────────────────

const STORAGE_KEY = 'multi_signup_form_data';
const STORAGE_STEP_KEY = 'multi_signup_form_step';

export const saveFormData = (data) => {
  try {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    localStorage.setItem('multi_signup_form_saved_at', new Date().toISOString());
  } catch (err) {
    console.warn('Failed to save form data to localStorage:', err);
  }
};

export const loadFormData = () => {
  try {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.warn('Failed to load form data from localStorage:', err);
    return null;
  }
};

export const saveCurrentStep = (step) => {
  try {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_STEP_KEY, String(step));
  } catch (err) {
    console.warn('Failed to save step to localStorage:', err);
  }
};

export const loadCurrentStep = () => {
  try {
    if (typeof window === 'undefined') return 0;
    const raw = localStorage.getItem(STORAGE_STEP_KEY);
    return raw ? parseInt(raw, 10) : 0;
  } catch (err) {
    return 0;
  }
};

export const clearFormData = () => {
  try {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_STEP_KEY);
    localStorage.removeItem('multi_signup_form_saved_at');
  } catch (err) {
    console.warn('Failed to clear form data from localStorage:', err);
  }
};

export const getSavedAt = () => {
  try {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('multi_signup_form_saved_at');
  } catch {
    return null;
  }
};
