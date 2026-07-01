'use client';

import { useState, useCallback, useEffect } from 'react';
import { Formik, Form, useFormikContext } from 'formik';
import {
  Box,
  Button,
  CircularProgress,
  Typography,
  Alert,
} from '@mui/material';
import {
  ArrowBackOutlined,
  ArrowForwardOutlined,
  SendOutlined,
  RestoreOutlined,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useSnackbar } from 'notistack';

import StepIndicator from '../ui/StepIndicator';
import SkeletonLoader from '../ui/SkeletonLoader';
import StepPersonal from './StepPersonal';
import StepContact from './StepContact';
import StepAddress from './StepAddress';
import StepAccount from './StepAccount';
import StepReview from './StepReview';

import { INITIAL_VALUES, FORM_STEPS } from '../../utils/formHelpers';
import { stepSchemas } from '../../validation/schemas';
import { useFormPersist } from '../../hooks/useFormPersist';
import {
  loadFormData,
  loadCurrentStep,
  clearFormData,
  getSavedAt,
} from '../../utils/localStorage';

const TOTAL_STEPS = FORM_STEPS.length;

// Slide animation variants for step transitions
const slideVariants = {
  enterRight: { opacity: 0, x: 60 },
  enterLeft: { opacity: 0, x: -60 },
  center: { opacity: 1, x: 0 },
  exitRight: { opacity: 0, x: -60 },
  exitLeft: { opacity: 0, x: 60 },
};

function FormStepContent({ step, onGoToStep }) {
  switch (step) {
    case 0: return <StepPersonal />;
    case 1: return <StepContact />;
    case 2: return <StepAddress />;
    case 3: return <StepAccount />;
    case 4: return <StepReview onGoToStep={onGoToStep} />;
    default: return null;
  }
}



export default function MultiStepForm() {
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();

  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1); // 1=forward, -1=backward
  const [loading, setLoading] = useState(true);
  const [initialValues, setInitialValues] = useState(INITIAL_VALUES);
  const [savedAt, setSavedAt] = useState(null);
  const [showResumeAlert, setShowResumeAlert] = useState(false);

  // Load saved data on mount
  useEffect(() => {
    const saved = loadFormData();
    const savedStep = loadCurrentStep();
    const savedTime = getSavedAt();

    if (saved) {
      setInitialValues({ ...INITIAL_VALUES, ...saved });
      setCurrentStep(savedStep || 0);
      setSavedAt(savedTime);
      setShowResumeAlert(true);
    }

    // Simulate slight loading delay for skeleton
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleGoToStep = useCallback((step) => {
    setDirection(step > currentStep ? 1 : -1);
    setCurrentStep(step);
  }, [currentStep]);

  const handleNext = async (validateForm, setTouched, values) => {
    // Validate only current step fields
    const schema = stepSchemas[currentStep];
    if (!schema) {
      // Review step — just move forward (submit handled separately)
      return true;
    }

    try {
      await schema.validate(values, { abortEarly: false });
      setDirection(1);
      setCurrentStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return true;
    } catch (err) {
      // Touch all fields in this step
      const fieldErrors = {};
      err.inner?.forEach((e) => { fieldErrors[e.path] = true; });
      setTouched(fieldErrors, false);
      enqueueSnackbar('Please fix the errors before continuing', {
        variant: 'error',
        anchorOrigin: { vertical: 'bottom', horizontal: 'center' },
      });
      return false;
    }
  };

  const handleBack = () => {
    setDirection(-1);
    setCurrentStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      // Simulate API call
      await new Promise((res) => setTimeout(res, 2000));

      enqueueSnackbar('Registration successful! Welcome aboard 🎉', {
        variant: 'success',
        anchorOrigin: { vertical: 'top', horizontal: 'center' },
      });

      clearFormData();
      router.push('/success');
    } catch (err) {
      enqueueSnackbar('Something went wrong. Please try again.', {
        variant: 'error',
        anchorOrigin: { vertical: 'bottom', horizontal: 'center' },
      });
      setSubmitting(false);
    }
  };

  const handleClearSaved = (resetForm) => {
    clearFormData();
    resetForm({ values: INITIAL_VALUES });
    setCurrentStep(0);
    setShowResumeAlert(false);
    enqueueSnackbar('Saved progress cleared. Starting fresh!', {
      variant: 'info',
      anchorOrigin: { vertical: 'bottom', horizontal: 'center' },
    });
  };

  if (loading) {
    return (
      <Box sx={{ p: { xs: 2, sm: 3 } }}>
        <SkeletonLoader />
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        enableReinitialize
        validateOnChange
        validateOnBlur
      >
        {({ values, isSubmitting, validateForm, setTouched, resetForm }) => (
          <Form noValidate>
            {/* Auto-save hook */}
            <AutoSave currentStep={currentStep} />

            {/* Resume alert */}
            {showResumeAlert && savedAt && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Alert
                  severity="info"
                  icon={<RestoreOutlined />}
                  action={
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                      <Button
                        size="small"
                        onClick={() => handleClearSaved(resetForm)}
                        sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.7rem' }}
                      >
                        Start Over
                      </Button>
                    </Box>
                  }
                  sx={{
                    mb: 3,
                    bgcolor: 'rgba(33,150,243,0.1)',
                    border: '1px solid rgba(33,150,243,0.25)',
                    color: 'rgba(255,255,255,0.8)',
                    borderRadius: '12px',
                    '& .MuiAlert-icon': { color: '#2196f3' },
                  }}
                >
                  <Typography variant="caption">
                    Progress resumed from {new Date(savedAt).toLocaleString()}
                  </Typography>
                </Alert>
              </motion.div>
            )}

            {/* Step indicator */}
            <StepIndicator currentStep={currentStep} totalSteps={TOTAL_STEPS} />

            {/* Step content */}
            <Box sx={{ minHeight: { xs: 400, sm: 450 }, position: 'relative', overflow: 'hidden' }}>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentStep}
                  custom={direction}
                  variants={slideVariants}
                  initial={direction > 0 ? 'enterRight' : 'enterLeft'}
                  animate="center"
                  exit={direction > 0 ? 'exitRight' : 'exitLeft'}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  style={{ width: '100%' }}
                >
                  <FormStepContent step={currentStep} onGoToStep={handleGoToStep} />
                </motion.div>
              </AnimatePresence>
            </Box>

            {/* Navigation buttons */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mt: 4,
                pt: 3,
                borderTop: '1px solid rgba(255,255,255,0.08)',
                gap: 2,
                flexWrap: 'wrap',
              }}
            >
              {/* Back button */}
              <Button
                variant="outlined"
                onClick={handleBack}
                disabled={currentStep === 0 || isSubmitting}
                startIcon={<ArrowBackOutlined />}
                sx={{
                  borderColor: 'rgba(255,255,255,0.15)',
                  color: 'rgba(255,255,255,0.7)',
                  borderRadius: '12px',
                  px: { xs: 2, sm: 3 },
                  py: 1.25,
                  fontFamily: 'inherit',
                  fontWeight: 600,
                  minWidth: { xs: 100, sm: 120 },
                  '&:hover': {
                    borderColor: 'rgba(255,255,255,0.35)',
                    bgcolor: 'rgba(255,255,255,0.05)',
                  },
                  '&:disabled': {
                    borderColor: 'rgba(255,255,255,0.06)',
                    color: 'rgba(255,255,255,0.2)',
                  },
                }}
              >
                Back
              </Button>

              {/* Step info (center, visible sm+) */}
              <Typography
                variant="caption"
                sx={{
                  color: 'rgba(255,255,255,0.3)',
                  display: { xs: 'none', sm: 'block' },
                  textAlign: 'center',
                  flex: 1,
                }}
              >
                {currentStep < TOTAL_STEPS - 1
                  ? 'Your progress is saved automatically'
                  : 'Ready to submit your registration'}
              </Typography>

              {/* Next / Submit button */}
              {currentStep < TOTAL_STEPS - 1 ? (
                <Button
                  variant="contained"
                  onClick={() => handleNext(validateForm, setTouched, values)}
                  endIcon={<ArrowForwardOutlined />}
                  sx={{
                    background: 'linear-gradient(135deg, #6C63FF, #a78bfa)',
                    borderRadius: '12px',
                    px: { xs: 2.5, sm: 4 },
                    py: 1.25,
                    fontFamily: 'inherit',
                    fontWeight: 700,
                    minWidth: { xs: 120, sm: 150 },
                    boxShadow: '0 4px 20px rgba(108,99,255,0.4)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #5b52ff, #9370db)',
                      boxShadow: '0 6px 24px rgba(108,99,255,0.5)',
                      transform: 'translateY(-1px)',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  Continue
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="contained"
                  disabled={isSubmitting}
                  endIcon={
                    isSubmitting ? (
                      <CircularProgress size={16} sx={{ color: 'white' }} />
                    ) : (
                      <SendOutlined />
                    )
                  }
                  sx={{
                    background: isSubmitting
                      ? 'rgba(108,99,255,0.4)'
                      : 'linear-gradient(135deg, #FF6584, #ff8fab)',
                    borderRadius: '12px',
                    px: { xs: 2.5, sm: 4 },
                    py: 1.25,
                    fontFamily: 'inherit',
                    fontWeight: 700,
                    minWidth: { xs: 130, sm: 160 },
                    boxShadow: isSubmitting ? 'none' : '0 4px 20px rgba(255,101,132,0.4)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #ff4d6d, #ff6b8a)',
                      boxShadow: '0 6px 24px rgba(255,101,132,0.5)',
                      transform: 'translateY(-1px)',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </Button>
              )}
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
}

// Separate component to use Formik context for auto-save
function AutoSave({ currentStep }) {
  const { values } = useFormikContext();
  useFormPersist(values, currentStep);
  return null;
}
