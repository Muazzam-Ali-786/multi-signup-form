'use client';

import { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Divider,
} from '@mui/material';
import {
  CheckCircleOutlined,
  HomeOutlined,
  PersonAddOutlined,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import Link from 'next/link';

const confettiColors = ['#6C63FF', '#FF6584', '#a78bfa', '#4caf50', '#2196f3', '#ffc107'];

function ConfettiPiece({ index }) {
  const color = confettiColors[index % confettiColors.length];
  const x = Math.random() * 100;
  const delay = Math.random() * 1.5;
  const size = 6 + Math.random() * 8;

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: -20,
        width: size,
        height: size,
        borderRadius: Math.random() > 0.5 ? '50%' : '2px',
        backgroundColor: color,
        opacity: 0,
      }}
      animate={{
        y: ['0vh', '110vh'],
        rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        delay,
        ease: 'linear',
        repeat: Infinity,
        repeatDelay: Math.random() * 3,
      }}
    />
  );
}

export default function SuccessPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at center, rgba(108,99,255,0.18) 0%, transparent 60%), #0D0D1A',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
        px: { xs: 2, sm: 3 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Confetti */}
      {mounted && (
        <Box sx={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <ConfettiPiece key={i} index={i} />
          ))}
        </Box>
      )}

      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <Paper
            elevation={0}
            sx={{
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: '28px',
              p: { xs: 3, sm: 5 },
              textAlign: 'center',
              boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
            }}
          >
            {/* Success icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <Box
                sx={{
                  width: { xs: 80, sm: 100 },
                  height: { xs: 80, sm: 100 },
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #4caf50, #81c784)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                  boxShadow: '0 0 40px rgba(76,175,80,0.4)',
                }}
              >
                <CheckCircleOutlined
                  sx={{ color: 'white', fontSize: { xs: 44, sm: 56 } }}
                />
              </Box>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: 'white',
                  mb: 1,
                  fontSize: { xs: '1.6rem', sm: '2rem' },
                  background: 'linear-gradient(135deg, #ffffff, rgba(255,255,255,0.75))',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                You&apos;re All Set! 🎉
              </Typography>

              <Typography
                variant="body1"
                sx={{ color: 'rgba(255,255,255,0.5)', mb: 3, lineHeight: 1.7 }}
              >
                Your account has been successfully created. Welcome to FormFlow — we&apos;re thrilled to have you on board!
              </Typography>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', mb: 3 }} />

              {/* Stats row */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: { xs: 2, sm: 4 },
                  mb: 4,
                  flexWrap: 'wrap',
                }}
              >
                {[
                  { label: 'Steps Completed', value: '5/5' },
                  { label: 'Data Secured', value: '100%' },
                  { label: 'Status', value: 'Active ✓' },
                ].map((stat) => (
                  <Box key={stat.label} sx={{ textAlign: 'center' }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: '#a78bfa',
                        fontSize: { xs: '1rem', sm: '1.2rem' },
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: 'rgba(255,255,255,0.35)' }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* CTA buttons */}
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  component={Link}
                  href="/"
                  variant="outlined"
                  startIcon={<HomeOutlined />}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.7)',
                    borderRadius: '12px',
                    px: 3,
                    py: 1.25,
                    fontFamily: 'inherit',
                    fontWeight: 600,
                    '&:hover': {
                      borderColor: 'rgba(255,255,255,0.35)',
                      bgcolor: 'rgba(255,255,255,0.05)',
                    },
                  }}
                >
                  Go Home
                </Button>

                <Button
                  component={Link}
                  href="/signup"
                  variant="contained"
                  startIcon={<PersonAddOutlined />}
                  sx={{
                    background: 'linear-gradient(135deg, #6C63FF, #a78bfa)',
                    borderRadius: '12px',
                    px: 3,
                    py: 1.25,
                    fontFamily: 'inherit',
                    fontWeight: 700,
                    boxShadow: '0 4px 20px rgba(108,99,255,0.4)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #5b52ff, #9370db)',
                      transform: 'translateY(-1px)',
                      boxShadow: '0 6px 24px rgba(108,99,255,0.5)',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  New Registration
                </Button>
              </Box>
            </motion.div>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}
