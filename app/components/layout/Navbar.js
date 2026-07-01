'use client';

import { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  IconButton,
  Tooltip,
  Chip,
} from '@mui/material';
import {
  GetAppOutlined,
  WifiOffOutlined,
  AssignmentIndOutlined,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useInstallPrompt } from '../../hooks/useInstallPrompt';

export default function Navbar() {
  const { installPrompt, isInstalled, isIOS, triggerInstall } = useInstallPrompt();
  const [isOnline, setIsOnline] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [showIOSTip, setShowIOSTip] = useState(false);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: scrolled ? 'rgba(13,13,26,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <Toolbar
          sx={{
            px: { xs: 2, sm: 3, md: 4 },
            minHeight: { xs: 56, sm: 64 },
            maxWidth: 1200,
            mx: 'auto',
            width: '100%',
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <motion.div
              whileHover={{ scale: 1.03 }}
              style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 16px rgba(108,99,255,0.4)',
                }}
              >
                <AssignmentIndOutlined sx={{ color: 'white', fontSize: 18 }} />
              </Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '0.95rem', sm: '1.1rem' },
                  background: 'linear-gradient(135deg, #6C63FF, #a78bfa)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                  display: { xs: 'none', sm: 'block' },
                }}
              >
                FormFlow
              </Typography>
            </motion.div>
          </Link>

          <Box sx={{ flex: 1 }} />

          {/* Offline indicator */}
          <AnimatePresence>
            {!isOnline && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <Chip
                  icon={<WifiOffOutlined sx={{ fontSize: 14 }} />}
                  label="Offline"
                  size="small"
                  sx={{
                    bgcolor: 'rgba(244,67,54,0.15)',
                    color: '#f44336',
                    border: '1px solid rgba(244,67,54,0.25)',
                    mr: 1,
                    '& .MuiChip-icon': { color: '#f44336' },
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Install button */}
          {!isInstalled && (installPrompt || isIOS) && (
            <Tooltip title={isIOS ? 'Tap Share → Add to Home Screen' : 'Install App'}>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<GetAppOutlined sx={{ fontSize: 16 }} />}
                  onClick={() => {
                    if (isIOS) setShowIOSTip(true);
                    else triggerInstall();
                  }}
                  sx={{
                    borderColor: 'rgba(108,99,255,0.4)',
                    color: '#a78bfa',
                    borderRadius: '10px',
                    px: { xs: 1.5, sm: 2 },
                    py: 0.75,
                    fontFamily: 'inherit',
                    fontWeight: 600,
                    fontSize: { xs: '0.72rem', sm: '0.8rem' },
                    '&:hover': {
                      borderColor: '#6C63FF',
                      bgcolor: 'rgba(108,99,255,0.1)',
                    },
                  }}
                >
                  <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                    Install App
                  </Box>
                  <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                    Install
                  </Box>
                </Button>
              </motion.div>
            </Tooltip>
          )}
        </Toolbar>
      </AppBar>

      {/* iOS tip snackbar */}
      <AnimatePresence>
        {showIOSTip && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            style={{
              position: 'fixed',
              bottom: 24,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 9999,
              maxWidth: '90vw',
            }}
          >
            <Box
              sx={{
                bgcolor: '#1a1a2e',
                border: '1px solid rgba(108,99,255,0.3)',
                borderRadius: '16px',
                p: 2,
                backdropFilter: 'blur(20px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                cursor: 'pointer',
              }}
              onClick={() => setShowIOSTip(false)}
            >
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)', textAlign: 'center' }}>
                📱 Tap the <strong>Share</strong> button ⎋ then <strong>Add to Home Screen</strong> ➕
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.3)', display: 'block', textAlign: 'center', mt: 0.5 }}>
                Tap to dismiss
              </Typography>
            </Box>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
