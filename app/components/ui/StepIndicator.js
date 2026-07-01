'use client';

import { Box, LinearProgress, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { FORM_STEPS } from '../../utils/formHelpers';

export default function StepIndicator({ currentStep, totalSteps }) {
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <Box sx={{ width: '100%', mb: { xs: 3, sm: 4 } }}>
      {/* Step dots row */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: { xs: 0.5, sm: 1 },
          mb: 2,
          flexWrap: 'nowrap',
          overflowX: 'auto',
          pb: 0.5,
        }}
      >
        {FORM_STEPS.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;
          const isFuture = index > currentStep;

          return (
            <Box
              key={step.id}
              sx={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}
            >
              {/* Connector line */}
              {index > 0 && (
                <Box
                  sx={{
                    width: { xs: 20, sm: 32, md: 48 },
                    height: 2,
                    bgcolor: isCompleted ? 'primary.main' : 'rgba(255,255,255,0.1)',
                    transition: 'background-color 0.4s ease',
                    mx: 0.5,
                    flexShrink: 0,
                  }}
                />
              )}

              {/* Step circle */}
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <Box
                  sx={{
                    width: { xs: 32, sm: 40, md: 44 },
                    height: { xs: 32, sm: 40, md: 44 },
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    cursor: 'default',
                    transition: 'all 0.3s ease',
                    background: isCompleted
                      ? 'linear-gradient(135deg, #6C63FF, #a78bfa)'
                      : isActive
                      ? 'linear-gradient(135deg, #6C63FF, #FF6584)'
                      : 'rgba(255,255,255,0.06)',
                    border: isActive
                      ? '2px solid #6C63FF'
                      : isCompleted
                      ? '2px solid #6C63FF'
                      : '2px solid rgba(255,255,255,0.15)',
                    boxShadow: isActive
                      ? '0 0 16px rgba(108,99,255,0.6)'
                      : isCompleted
                      ? '0 0 8px rgba(108,99,255,0.3)'
                      : 'none',
                  }}
                >
                  {isCompleted ? (
                    <Typography
                      sx={{ fontSize: { xs: '14px', sm: '16px' }, lineHeight: 1 }}
                    >
                      ✓
                    </Typography>
                  ) : (
                    <Typography
                      sx={{
                        fontSize: { xs: '12px', sm: '14px' },
                        color: isFuture ? 'rgba(255,255,255,0.3)' : 'white',
                        lineHeight: 1,
                      }}
                    >
                      {step.icon}
                    </Typography>
                  )}
                </Box>
              </motion.div>
            </Box>
          );
        })}
      </Box>

      {/* Step label */}
      <Typography
        variant="body2"
        align="center"
        sx={{
          color: 'rgba(255,255,255,0.5)',
          fontSize: { xs: '0.7rem', sm: '0.8rem' },
          mb: 1.5,
          letterSpacing: 1,
          textTransform: 'uppercase',
        }}
      >
        Step {currentStep + 1} of {totalSteps} — {FORM_STEPS[currentStep]?.label}
      </Typography>

      {/* Progress bar */}
      <Box sx={{ position: 'relative' }}>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 6,
            borderRadius: 3,
            bgcolor: 'rgba(255,255,255,0.08)',
            '& .MuiLinearProgress-bar': {
              borderRadius: 3,
              background: 'linear-gradient(90deg, #6C63FF, #FF6584)',
              transition: 'transform 0.5s ease',
            },
          }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            position: 'absolute',
            right: 0,
            top: -20,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: '#a78bfa',
              fontWeight: 600,
              fontSize: '0.7rem',
            }}
          >
            {Math.round(progress)}%
          </Typography>
        </motion.div>
      </Box>
    </Box>
  );
}
