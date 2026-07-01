'use client';

import { Box, Grid, Typography, FormControlLabel, Checkbox, FormHelperText } from '@mui/material';
import { AlternateEmailOutlined, SecurityOutlined } from '@mui/icons-material';
import { useFormikContext } from 'formik';
import { motion } from 'framer-motion';
import FormField from '../ui/FormField';
import PasswordField from '../ui/PasswordField';

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function StepAccount() {
  const { values, errors, touched, handleChange, handleBlur } = useFormikContext();

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <Box sx={{ mb: 3 }}>
        <motion.div variants={itemVariants}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'white', mb: 0.5 }}>
            Account Setup
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)' }}>
            Create a secure account to protect your profile.
          </Typography>
        </motion.div>
      </Box>

      <Grid container spacing={2}>
        <Grid item="true" xs={12}>
          <motion.div variants={itemVariants}>
            <FormField
              name="username"
              label="Username *"
              icon={AlternateEmailOutlined}
              autoComplete="username"
              helperText="Letters, numbers, underscores, dots, hyphens only"
            />
          </motion.div>
        </Grid>

        <Grid item="true" xs={12}>
          <motion.div variants={itemVariants}>
            <PasswordField
              name="password"
              label="Password *"
              showStrength
              autoComplete="new-password"
            />
          </motion.div>
        </Grid>

        <Grid item="true" xs={12}>
          <motion.div variants={itemVariants}>
            <PasswordField
              name="confirmPassword"
              label="Confirm Password *"
              autoComplete="new-password"
            />
          </motion.div>
        </Grid>

        {/* Password requirements */}
        <Grid item="true" xs={12}>
          <motion.div variants={itemVariants}>
            <Box
              sx={{
                p: 2,
                borderRadius: '12px',
                bgcolor: 'rgba(108,99,255,0.08)',
                border: '1px solid rgba(108,99,255,0.2)',
                mb: 1,
              }}
            >
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 1, fontWeight: 600 }}>
                <SecurityOutlined sx={{ fontSize: 14, mr: 0.5, verticalAlign: 'middle' }} />
                Password requirements:
              </Typography>
              {[
                'At least 8 characters',
                'One uppercase letter (A–Z)',
                'One lowercase letter (a–z)',
                'One number (0–9)',
                'One special character (!@#$%...)',
              ].map((req) => {
                const pw = values.password || '';
                const checks = [
                  pw.length >= 8,
                  /[A-Z]/.test(pw),
                  /[a-z]/.test(pw),
                  /[0-9]/.test(pw),
                  /[@$!%*?&#^()_+=[\]{}|;:'",.<>/\\`~-]/.test(pw),
                ];
                const idx = [
                  'At least 8 characters',
                  'One uppercase letter (A–Z)',
                  'One lowercase letter (a–z)',
                  'One number (0–9)',
                  'One special character (!@#$%...)',
                ].indexOf(req);
                const met = pw && checks[idx];
                return (
                  <Typography
                    key={req}
                    variant="caption"
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      color: met ? '#4caf50' : 'rgba(255,255,255,0.35)',
                      transition: 'color 0.3s ease',
                      mb: 0.3,
                    }}
                  >
                    <span>{met ? '✓' : '○'}</span> {req}
                  </Typography>
                );
              })}
            </Box>
          </motion.div>
        </Grid>

        <Grid item="true" xs={12}>
          <motion.div variants={itemVariants}>
            <Box>
              <FormControlLabel
                control={
                  <Checkbox
                    name="agreeToTerms"
                    checked={values.agreeToTerms}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    sx={{
                      color: 'rgba(255,255,255,0.3)',
                      '&.Mui-checked': { color: '#6C63FF' },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    I agree to the{' '}
                    <Box component="span" sx={{ color: '#a78bfa', cursor: 'pointer', textDecoration: 'underline' }}>
                      Terms of Service
                    </Box>{' '}
                    and{' '}
                    <Box component="span" sx={{ color: '#a78bfa', cursor: 'pointer', textDecoration: 'underline' }}>
                      Privacy Policy
                    </Box>{' '}
                    *
                  </Typography>
                }
              />
              {touched.agreeToTerms && errors.agreeToTerms && (
                <FormHelperText sx={{ color: '#f44336', ml: 4 }}>{errors.agreeToTerms}</FormHelperText>
              )}
            </Box>
          </motion.div>
        </Grid>

        <Grid item="true" xs={12}>
          <motion.div variants={itemVariants}>
            <FormControlLabel
              control={
                <Checkbox
                  name="subscribeNewsletter"
                  checked={values.subscribeNewsletter}
                  onChange={handleChange}
                  sx={{
                    color: 'rgba(255,255,255,0.3)',
                    '&.Mui-checked': { color: '#6C63FF' },
                  }}
                />
              }
              label={
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                  Subscribe to newsletter for updates and tips
                </Typography>
              }
            />
          </motion.div>
        </Grid>
      </Grid>
    </motion.div>
  );
}
