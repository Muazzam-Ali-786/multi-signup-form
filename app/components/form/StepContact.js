'use client';

import { Box, Grid, Typography } from '@mui/material';
import {
  EmailOutlined,
  PhoneOutlined,
  PhoneIphoneOutlined,
  LanguageOutlined,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import FormField from '../ui/FormField';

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

export default function StepContact() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <Box sx={{ mb: 3 }}>
        <motion.div variants={itemVariants}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'white', mb: 0.5 }}>
            Contact Information
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)' }}>
            How can we reach you? Your info is kept private and secure.
          </Typography>
        </motion.div>
      </Box>

      <Grid container spacing={2}>
        <Grid item="true" xs={12}>
          <motion.div variants={itemVariants}>
            <FormField
              name="email"
              label="Email Address *"
              type="email"
              icon={EmailOutlined}
              autoComplete="email"
              inputProps={{ inputMode: 'email' }}
            />
          </motion.div>
        </Grid>

        <Grid item="true" xs={12} sm={6}>
          <motion.div variants={itemVariants}>
            <FormField
              name="phone"
              label="Phone Number *"
              type="tel"
              icon={PhoneOutlined}
              autoComplete="tel"
              inputProps={{ inputMode: 'tel' }}
              helperText="Format: 555-867-5309"
            />
          </motion.div>
        </Grid>

        <Grid item="true" xs={12} sm={6}>
          <motion.div variants={itemVariants}>
            <FormField
              name="alternatePhone"
              label="Alternate Phone (optional)"
              type="tel"
              icon={PhoneIphoneOutlined}
              inputProps={{ inputMode: 'tel' }}
            />
          </motion.div>
        </Grid>

        <Grid item="true" xs={12}>
          <motion.div variants={itemVariants}>
            <FormField
              name="website"
              label="Website (optional)"
              type="url"
              icon={LanguageOutlined}
              autoComplete="url"
              helperText="Include https:// e.g. https://yourwebsite.com"
            />
          </motion.div>
        </Grid>
      </Grid>
    </motion.div>
  );
}
