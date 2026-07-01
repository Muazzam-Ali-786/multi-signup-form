'use client';

import { Box, Grid, Typography, MenuItem, FormControl, InputLabel, Select, FormHelperText } from '@mui/material';
import {
  PersonOutlined,
  BadgeOutlined,
  WcOutlined,
  NotesOutlined,
} from '@mui/icons-material';
import { useFormikContext } from 'formik';
import { motion } from 'framer-motion';
import FormField, { fieldSx } from '../ui/FormField';
import { GENDER_OPTIONS } from '../../utils/formHelpers';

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

export default function StepPersonal() {
  const { values, errors, touched, handleChange, handleBlur } = useFormikContext();

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <Box sx={{ mb: 3 }}>
        <motion.div variants={itemVariants}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'white', mb: 0.5 }}>
            Personal Information
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)' }}>
            Tell us a bit about yourself to get started.
          </Typography>
        </motion.div>
      </Box>

      <Grid container spacing={2}>
        <Grid item="true" xs={12} sm={6}>
          <motion.div variants={itemVariants}>
            <FormField
              name="firstName"
              label="First Name *"
              icon={PersonOutlined}
              autoComplete="given-name"
            />
          </motion.div>
        </Grid>

        <Grid item="true" xs={12} sm={6}>
          <motion.div variants={itemVariants}>
            <FormField
              name="lastName"
              label="Last Name *"
              icon={BadgeOutlined}
              autoComplete="family-name"
            />
          </motion.div>
        </Grid>

        <Grid item="true" xs={12} sm={6}>
          <motion.div variants={itemVariants}>
            <FormField
              name="dateOfBirth"
              label="Date of Birth *"
              type="date"
              InputLabelProps={{ shrink: true }}
              inputProps={{ max: new Date().toISOString().split('T')[0] }}
            />
          </motion.div>
        </Grid>

        <Grid item="true" xs={12} sm={6}>
          <motion.div variants={itemVariants}>
            <FormControl
              fullWidth
              error={Boolean(touched.gender && errors.gender)}
              sx={fieldSx}
            >
              <InputLabel sx={{ color: 'rgba(255,255,255,0.45)', '&.Mui-focused': { color: '#a78bfa' } }}>
                Gender *
              </InputLabel>
              <Select
                name="gender"
                value={values.gender}
                label="Gender *"
                onChange={handleChange}
                onBlur={handleBlur}
                startAdornment={<WcOutlined sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 20, mr: 1 }} />}
                MenuProps={{
                  slotProps: {
                    paper: {
                      sx: {
                        bgcolor: '#1a1a2e',
                        border: '1px solid rgba(255,255,255,0.1)',
                        '& .MuiMenuItem-root': {
                          color: 'white',
                          '&:hover': { bgcolor: 'rgba(108,99,255,0.2)' },
                          '&.Mui-selected': { bgcolor: 'rgba(108,99,255,0.3)' },
                        },
                      },
                    },
                  },
                }}
                sx={{ color: 'white', borderRadius: '12px' }}
              >
                {GENDER_OPTIONS.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
              {touched.gender && errors.gender && (
                <FormHelperText sx={{ color: '#f44336', ml: 0 }}>{errors.gender}</FormHelperText>
              )}
            </FormControl>
          </motion.div>
        </Grid>

        <Grid item="true" xs={12}>
          <motion.div variants={itemVariants}>
            <FormField
              name="bio"
              label="Short Bio (optional)"
              icon={NotesOutlined}
              multiline
              rows={3}
              inputProps={{ maxLength: 300 }}
              helperText={`${values.bio?.length || 0}/300 characters`}
            />
          </motion.div>
        </Grid>
      </Grid>
    </motion.div>
  );
}
