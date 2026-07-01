'use client';

import { Box, Container, Typography, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import MultiStepForm from '../components/form/MultiStepForm';

export default function SignupPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at top left, rgba(108,99,255,0.15) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(255,101,132,0.1) 0%, transparent 50%), #0D0D1A',
        pt: { xs: 2, sm: 4 },
        pb: { xs: 4, sm: 6 },
        px: { xs: 1.5, sm: 2 },
      }}
    >
      <Container maxWidth="md" disableGutters>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <Paper
            elevation={0}
            sx={{
              background: 'rgba(255,255,255,0.035)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: { xs: '20px', sm: '28px' },
              p: { xs: 2.5, sm: 3.5, md: 4.5 },
              boxShadow: '0 24px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Decorative glow blobs */}
            <Box
              sx={{
                position: 'absolute',
                top: -60,
                right: -60,
                width: 200,
                height: 200,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                bottom: -40,
                left: -40,
                width: 160,
                height: 160,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,101,132,0.1) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            <MultiStepForm />
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}
