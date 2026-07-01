'use client';

import { Box, Grid, Typography, MenuItem, FormControl, InputLabel, Select, FormHelperText } from '@mui/material';
import {
  HomeOutlined,
  ApartmentOutlined,
  LocationCityOutlined,
  FmdGoodOutlined,
  PublicOutlined,
  MarkunreadMailboxOutlined,
} from '@mui/icons-material';
import { useFormikContext } from 'formik';
import { motion } from 'framer-motion';
import FormField, { fieldSx } from '../ui/FormField';
import { COUNTRIES, PK_PROVINCES, PK_CITIES } from '../../utils/formHelpers';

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

const selectMenuProps = {
  slotProps: {
    paper: {
      sx: {
        bgcolor: '#1a1a2e',
        border: '1px solid rgba(255,255,255,0.1)',
        maxHeight: 250,
        '& .MuiMenuItem-root': {
          color: 'white',
          '&:hover': { bgcolor: 'rgba(108,99,255,0.2)' },
          '&.Mui-selected': { bgcolor: 'rgba(108,99,255,0.3)' },
        },
      },
    },
  },
};

export default function StepAddress() {
  const { values, errors, touched, handleChange, handleBlur } = useFormikContext();

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <Box sx={{ mb: 3 }}>
        <motion.div variants={itemVariants}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'white', mb: 0.5 }}>
            Address Information
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)' }}>
            Where are you based? We&apos;ll use this for account verification.
          </Typography>
        </motion.div>
      </Box>

      <Grid container spacing={2}>
        <Grid item="true" xs={12}>
          <motion.div variants={itemVariants}>
            <FormField
              name="street"
              label="Street Address *"
              icon={HomeOutlined}
              autoComplete="address-line1"
            />
          </motion.div>
        </Grid>

        <Grid item="true" xs={12} sm={4}>
          <motion.div variants={itemVariants}>
            <FormField
              name="aptUnit"
              label="Apt / Suite (optional)"
              icon={ApartmentOutlined}
              autoComplete="address-line2"
            />
          </motion.div>
        </Grid>

        <Grid item="true" xs={12} sm={8}>
          <motion.div variants={itemVariants}>
            <FormControl
              fullWidth
              error={Boolean(touched.city && errors.city)}
              sx={fieldSx}
            >
              <InputLabel sx={{ color: 'rgba(255,255,255,0.45)', '&.Mui-focused': { color: '#a78bfa' } }}>
                City *
              </InputLabel>
              <Select
                name="city"
                value={values.city}
                label="City *"
                onChange={handleChange}
                onBlur={handleBlur}
                startAdornment={<LocationCityOutlined sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 20, mr: 1 }} />}
                MenuProps={selectMenuProps}
                sx={{ color: 'white', borderRadius: '12px' }}
              >
                {PK_CITIES.map((c) => (
                  <MenuItem key={c} value={c}>{c}</MenuItem>
                ))}
              </Select>
              {touched.city && errors.city && (
                <FormHelperText sx={{ color: '#f44336', ml: 0 }}>{errors.city}</FormHelperText>
              )}
            </FormControl>
          </motion.div>
        </Grid>

        <Grid item="true" xs={12} sm={6}>
          <motion.div variants={itemVariants}>
            <FormControl
              fullWidth
              error={Boolean(touched.state && errors.state)}
              sx={fieldSx}
            >
              <InputLabel sx={{ color: 'rgba(255,255,255,0.45)', '&.Mui-focused': { color: '#a78bfa' } }}>
                Province *
              </InputLabel>
              <Select
                name="state"
                value={values.state}
                label="Province *"
                onChange={handleChange}
                onBlur={handleBlur}
                startAdornment={<FmdGoodOutlined sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 20, mr: 1 }} />}
                MenuProps={selectMenuProps}
                sx={{ color: 'white', borderRadius: '12px' }}
              >
                {PK_PROVINCES.map((s) => (
                  <MenuItem key={s} value={s}>{s}</MenuItem>
                ))}
              </Select>
              {touched.state && errors.state && (
                <FormHelperText sx={{ color: '#f44336', ml: 0 }}>{errors.state}</FormHelperText>
              )}
            </FormControl>
          </motion.div>
        </Grid>

        <Grid item="true" xs={12} sm={6}>
          <motion.div variants={itemVariants}>
            <FormField
              name="zipCode"
              label="ZIP / Postal Code *"
              icon={MarkunreadMailboxOutlined}
              autoComplete="postal-code"
              inputProps={{ inputMode: 'numeric' }}
            />
          </motion.div>
        </Grid>

        <Grid item="true" xs={12}>
          <motion.div variants={itemVariants}>
            <FormControl
              fullWidth
              error={Boolean(touched.country && errors.country)}
              sx={fieldSx}
            >
              <InputLabel sx={{ color: 'rgba(255,255,255,0.45)', '&.Mui-focused': { color: '#a78bfa' } }}>
                Country *
              </InputLabel>
              <Select
                name="country"
                value={values.country}
                label="Country *"
                onChange={handleChange}
                onBlur={handleBlur}
                startAdornment={<PublicOutlined sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 20, mr: 1 }} />}
                MenuProps={selectMenuProps}
                sx={{ color: 'white', borderRadius: '12px' }}
              >
                {COUNTRIES.map((c) => (
                  <MenuItem key={c} value={c}>{c}</MenuItem>
                ))}
              </Select>
              {touched.country && errors.country && (
                <FormHelperText sx={{ color: '#f44336', ml: 0 }}>{errors.country}</FormHelperText>
              )}
            </FormControl>
          </motion.div>
        </Grid>
      </Grid>
    </motion.div>
  );
}
