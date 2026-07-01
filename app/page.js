'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Chip,
} from '@mui/material';
import {
  ArrowForwardOutlined,
  ShieldOutlined,
  FlashOnOutlined,
  CloudDoneOutlined,
  PhoneIphoneOutlined,
  AutoAwesomeOutlined,
  StorageOutlined,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import Link from 'next/link';

const features = [
  {
    icon: <FlashOnOutlined sx={{ fontSize: 28 }} />,
    title: 'Lightning Fast',
    desc: 'Optimized performance with React 19 and server-side rendering.',
    color: '#ffc107',
  },
  {
    icon: <ShieldOutlined sx={{ fontSize: 28 }} />,
    title: 'Secure & Validated',
    desc: 'Real-time validation with Yup schemas and Formik state management.',
    color: '#4caf50',
  },
  {
    icon: <StorageOutlined sx={{ fontSize: 28 }} />,
    title: 'Auto-Save Progress',
    desc: 'Never lose your work. Form data persists automatically to local storage.',
    color: '#2196f3',
  },
  {
    icon: <CloudDoneOutlined sx={{ fontSize: 28 }} />,
    title: 'Works Offline',
    desc: 'Progressive Web App with service worker for offline availability.',
    color: '#9c27b0',
  },
  {
    icon: <PhoneIphoneOutlined sx={{ fontSize: 28 }} />,
    title: 'Mobile-First',
    desc: 'Fully responsive from 320px to 1440px. Optimized for touch input.',
    color: '#FF6584',
  },
  {
    icon: <AutoAwesomeOutlined sx={{ fontSize: 28 }} />,
    title: 'Premium UI',
    desc: 'Glassmorphism effects, smooth animations, and beautiful Material Design.',
    color: '#a78bfa',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function HomePage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at top, rgba(108,99,255,0.15) 0%, transparent 50%), radial-gradient(ellipse at bottom left, rgba(255,101,132,0.1) 0%, transparent 50%), #0D0D1A',
        overflowX: 'hidden',
      }}
    >
      {/* Animated background orbs */}
      <Box sx={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {[
          { top: '10%', left: '5%', size: 300, color: 'rgba(108,99,255,0.07)' },
          { top: '60%', right: '5%', size: 250, color: 'rgba(255,101,132,0.06)' },
          { top: '40%', left: '50%', size: 200, color: 'rgba(167,139,250,0.05)' },
        ].map((orb, i) => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              top: orb.top,
              left: orb.left,
              right: orb.right,
              width: orb.size,
              height: orb.size,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            }}
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* ── Hero Section ── */}
        <Box
          sx={{
            pt: { xs: 6, sm: 8, md: 12 },
            pb: { xs: 6, sm: 8 },
            textAlign: 'center',
          }}
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <Chip
                label="✨ Progressive Web App · Multi-Step Form"
                size="small"
                sx={{
                  bgcolor: 'rgba(108,99,255,0.15)',
                  color: '#a78bfa',
                  border: '1px solid rgba(108,99,255,0.25)',
                  mb: 3,
                  fontWeight: 600,
                  fontSize: { xs: '0.7rem', sm: '0.75rem' },
                  px: 1,
                }}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '2.2rem', sm: '3rem', md: '3.8rem', lg: '4.5rem' },
                  lineHeight: 1.1,
                  mb: 2.5,
                  background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.75) 40%, #a78bfa 70%, #6C63FF 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.03em',
                }}
              >
                Beautiful Registration,{' '}
                <Box component="span" sx={{ display: 'block' }}>
                  Effortlessly Done
                </Box>
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="body1"
                sx={{
                  color: 'rgba(255,255,255,0.5)',
                  fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' },
                  maxWidth: 600,
                  mx: 'auto',
                  mb: 5,
                  lineHeight: 1.7,
                  px: { xs: 1, sm: 0 },
                }}
              >
                A premium 5-step signup form with real-time validation, auto-save, offline support, and a stunning mobile-first design.
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', px: 1 }}>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    component={Link}
                    href="/signup"
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardOutlined />}
                    sx={{
                      background: 'linear-gradient(135deg, #6C63FF, #a78bfa)',
                      borderRadius: '14px',
                      px: { xs: 3, sm: 4 },
                      py: { xs: 1.4, sm: 1.6 },
                      fontFamily: 'inherit',
                      fontWeight: 700,
                      fontSize: { xs: '0.95rem', sm: '1rem' },
                      boxShadow: '0 8px 32px rgba(108,99,255,0.45)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #5b52ff, #9370db)',
                        boxShadow: '0 12px 40px rgba(108,99,255,0.55)',
                      },
                      transition: 'all 0.25s ease',
                    }}
                  >
                    Start Registration
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      borderColor: 'rgba(255,255,255,0.15)',
                      color: 'rgba(255,255,255,0.7)',
                      borderRadius: '14px',
                      px: { xs: 3, sm: 4 },
                      py: { xs: 1.4, sm: 1.6 },
                      fontFamily: 'inherit',
                      fontWeight: 600,
                      fontSize: { xs: '0.95rem', sm: '1rem' },
                      '&:hover': {
                        borderColor: 'rgba(255,255,255,0.3)',
                        bgcolor: 'rgba(255,255,255,0.04)',
                      },
                    }}
                    onClick={() => {
                      document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Learn More
                  </Button>
                </motion.div>
              </Box>
            </motion.div>

            {/* Floating step preview */}
            <motion.div
              variants={itemVariants}
              style={{ marginTop: 48 }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: { xs: 0.5, sm: 1 },
                  flexWrap: 'wrap',
                  px: 2,
                }}
              >
                {['Personal', 'Contact', 'Address', 'Account', 'Review'].map((step, i) => (
                  <Box
                    key={step}
                    sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1 } }}
                  >
                    {i > 0 && (
                      <Box
                        sx={{
                          width: { xs: 16, sm: 28 },
                          height: 1,
                          bgcolor: 'rgba(255,255,255,0.12)',
                        }}
                      />
                    )}
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 2, delay: i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Chip
                        label={`${i + 1}. ${step}`}
                        size="small"
                        sx={{
                          bgcolor: i === 0 ? 'rgba(108,99,255,0.25)' : 'rgba(255,255,255,0.05)',
                          color: i === 0 ? '#a78bfa' : 'rgba(255,255,255,0.4)',
                          border: `1px solid ${i === 0 ? 'rgba(108,99,255,0.4)' : 'rgba(255,255,255,0.08)'}`,
                          fontSize: { xs: '0.65rem', sm: '0.75rem' },
                        }}
                      />
                    </motion.div>
                  </Box>
                ))}
              </Box>
            </motion.div>
          </motion.div>
        </Box>

        {/* ── Features Section ── */}
        <Box id="features" sx={{ pb: { xs: 8, sm: 10, md: 14 } }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                textAlign: 'center',
                mb: 1,
                color: 'white',
                fontSize: { xs: '1.6rem', sm: '2rem', md: '2.4rem' },
              }}
            >
              Everything You Need
            </Typography>
            <Typography
              variant="body1"
              sx={{
                textAlign: 'center',
                color: 'rgba(255,255,255,0.4)',
                mb: { xs: 4, sm: 6 },
                px: { xs: 2, sm: 0 },
              }}
            >
              Built with modern technologies for a world-class experience
            </Typography>
          </motion.div>

          <Grid container spacing={{ xs: 2, sm: 3 }}>
            {features.map((feature, i) => (
              <Grid item="true" xs={12} sm={6} md={4} key={feature.title}>
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                >
                  <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                    <Box
                      sx={{
                        p: { xs: 2.5, sm: 3 },
                        borderRadius: '20px',
                        bgcolor: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.07)',
                        height: '100%',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          bgcolor: 'rgba(255,255,255,0.06)',
                          borderColor: 'rgba(255,255,255,0.12)',
                          boxShadow: `0 8px 32px rgba(0,0,0,0.3)`,
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: '14px',
                          bgcolor: `${feature.color}18`,
                          border: `1px solid ${feature.color}30`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: feature.color,
                          mb: 2,
                        }}
                      >
                        {feature.icon}
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, color: 'white', mb: 0.75, fontSize: '1rem' }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: 'rgba(255,255,255,0.45)', lineHeight: 1.65 }}
                      >
                        {feature.desc}
                      </Typography>
                    </Box>
                  </motion.div>
                </motion.div>
              </Grid>
            ))}
          </Grid>

          {/* CTA bottom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', marginTop: 56 }}
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ display: 'inline-block' }}>
              <Button
                component={Link}
                href="/signup"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardOutlined />}
                sx={{
                  background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                  borderRadius: '14px',
                  px: { xs: 4, sm: 5 },
                  py: { xs: 1.5, sm: 1.75 },
                  fontFamily: 'inherit',
                  fontWeight: 700,
                  fontSize: { xs: '1rem', sm: '1.1rem' },
                  boxShadow: '0 8px 32px rgba(108,99,255,0.4)',
                  '&:hover': {
                    boxShadow: '0 12px 48px rgba(108,99,255,0.55)',
                  },
                  transition: 'all 0.25s ease',
                }}
              >
                Get Started Now
              </Button>
            </motion.div>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
}
