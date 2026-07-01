'use client';

import { useEffect, useRef } from 'react';
import { saveFormData, saveCurrentStep } from '../utils/localStorage';

/**
 * Auto-saves Formik values to localStorage whenever they change.
 * Also saves the current step.
 */
export function useFormPersist(values, currentStep, debounceMs = 800) {
  const timerRef = useRef(null);

  useEffect(() => {
    // Debounce saves to avoid excessive writes
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      saveFormData(values);
      saveCurrentStep(currentStep);
    }, debounceMs);

    return () => clearTimeout(timerRef.current);
  }, [values, currentStep, debounceMs]);
}
