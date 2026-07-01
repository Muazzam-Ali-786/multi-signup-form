'use client';

import { Box, Grid, Typography, Divider, Chip } from '@mui/material';
import { CheckCircleOutlined, EditOutlined } from '@mui/icons-material';
import { useFormikContext } from 'formik';
import { motion } from 'framer-motion';
import { formatDate, maskPassword, capitalize } from '../../utils/formHelpers';

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

function ReviewSection({ title, emoji, children, onEdit, editStep }) {
  return (
    <motion.div variants={itemVariants}>
      <Box
        sx={{
          p: { xs: 2, sm: 2.5 },
          borderRadius: '16px',
          bgcolor: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          mb: 2,
          transition: 'border-color 0.2s ease',
          '&:hover': { borderColor: 'rgba(108,99,255,0.3)' },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'white', display: 'flex', alignItems: 'center', gap: 1 }}>
            <span>{emoji}</span> {title}
          </Typography>
          <Chip
            icon={<EditOutlined sx={{ fontSize: 14 }} />}
            label="Edit"
            size="small"
            onClick={onEdit}
            sx={{
              bgcolor: 'rgba(108,99,255,0.15)',
              color: '#a78bfa',
              border: '1px solid rgba(108,99,255,0.25)',
              cursor: 'pointer',
              '&:hover': { bgcolor: 'rgba(108,99,255,0.25)' },
              '& .MuiChip-icon': { color: '#a78bfa' },
            }}
          />
        </Box>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', mb: 2 }} />
        {children}
      </Box>
    </motion.div>
  );
}

function ReviewRow({ label, value }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1, gap: 1 }}>
      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', minWidth: 120, flexShrink: 0, pt: 0.2 }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)', textAlign: 'right', wordBreak: 'break-word' }}>
        {value || <em style={{ color: 'rgba(255,255,255,0.25)' }}>Not provided</em>}
      </Typography>
    </Box>
  );
}

export default function StepReview({ onGoToStep }) {
  const { values } = useFormikContext();

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <Box sx={{ mb: 3 }}>
        <motion.div variants={itemVariants}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <CheckCircleOutlined sx={{ color: '#6C63FF', fontSize: 28 }} />
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
              Review & Confirm
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)' }}>
            Please review your information before submitting. You can edit any section.
          </Typography>
        </motion.div>
      </Box>

      <ReviewSection title="Personal Information" emoji="👤" onEdit={() => onGoToStep(0)}>
        <ReviewRow label="First Name" value={values.firstName} />
        <ReviewRow label="Last Name" value={values.lastName} />
        <ReviewRow label="Date of Birth" value={formatDate(values.dateOfBirth)} />
        <ReviewRow label="Gender" value={capitalize(values.gender)} />
        {values.bio && <ReviewRow label="Bio" value={values.bio} />}
      </ReviewSection>

      <ReviewSection title="Contact Information" emoji="📞" onEdit={() => onGoToStep(1)}>
        <ReviewRow label="Email" value={values.email} />
        <ReviewRow label="Phone" value={values.phone} />
        {values.alternatePhone && <ReviewRow label="Alt. Phone" value={values.alternatePhone} />}
        {values.website && <ReviewRow label="Website" value={values.website} />}
      </ReviewSection>

      <ReviewSection title="Address Information" emoji="📍" onEdit={() => onGoToStep(2)}>
        <ReviewRow label="Street" value={values.street} />
        {values.aptUnit && <ReviewRow label="Apt / Suite" value={values.aptUnit} />}
        <ReviewRow label="City" value={values.city} />
        <ReviewRow label="State" value={values.state} />
        <ReviewRow label="ZIP Code" value={values.zipCode} />
        <ReviewRow label="Country" value={values.country} />
      </ReviewSection>

      <ReviewSection title="Account Details" emoji="🔐" onEdit={() => onGoToStep(3)}>
        <ReviewRow label="Username" value={`@${values.username}`} />
        <ReviewRow label="Password" value={maskPassword(values.password)} />
        <ReviewRow label="Newsletter" value={values.subscribeNewsletter ? '✓ Subscribed' : 'Not subscribed'} />
      </ReviewSection>

      {/* Agreement notice */}
      <motion.div variants={itemVariants}>
        <Box
          sx={{
            p: 2,
            borderRadius: '12px',
            bgcolor: 'rgba(76,175,80,0.08)',
            border: '1px solid rgba(76,175,80,0.2)',
          }}
        >
          <Typography variant="caption" sx={{ color: 'rgba(76,175,80,0.9)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <CheckCircleOutlined sx={{ fontSize: 14 }} />
            You have agreed to the Terms of Service and Privacy Policy.
          </Typography>
        </Box>
      </motion.div>
    </motion.div>
  );
}
