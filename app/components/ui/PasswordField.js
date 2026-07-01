'use client';

import { useState } from 'react';
import {
  TextField,
  InputAdornment,
  IconButton,
  Box,
  LinearProgress,
  Typography,
  Tooltip,
} from '@mui/material';
import { Visibility, VisibilityOff, LockOutlined } from '@mui/icons-material';
import { useField } from 'formik';
import { getPasswordStrength } from '../../validation/schemas';

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    color: 'white',
    fontFamily: 'inherit',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.05)',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.2s ease',
    '& fieldset': {
      borderColor: 'rgba(255,255,255,0.12)',
      transition: 'border-color 0.2s ease',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(108,99,255,0.5)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#6C63FF',
      borderWidth: '1.5px',
    },
    '&.Mui-error fieldset': {
      borderColor: '#f44336',
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255,255,255,0.45)',
    fontFamily: 'inherit',
    '&.Mui-focused': { color: '#a78bfa' },
    '&.Mui-error': { color: '#f44336' },
  },
  '& .MuiFormHelperText-root': {
    color: 'rgba(255,255,255,0.45)',
    fontFamily: 'inherit',
    '&.Mui-error': { color: '#f44336' },
  },
};

export default function PasswordField({ 
  name, 
  label, 
  showStrength = false, 
  InputProps,
  inputProps,
  InputLabelProps,
  ...props 
}) {
  const [field, meta] = useField(name);
  const [show, setShow] = useState(false);
  const strength = showStrength ? getPasswordStrength(field.value) : null;
  const hasError = Boolean(meta.touched && meta.error);

  const strengthBars = 6;

  return (
    <Box>
      <TextField
        {...field}
        {...props}
        label={label}
        type={show ? 'text' : 'password'}
        error={hasError}
        helperText={hasError ? meta.error : props.helperText || ' '}
        fullWidth
        sx={fieldSx}
        InputLabelProps={InputLabelProps}
        inputProps={inputProps}
        InputProps={{
          ...InputProps,
          startAdornment: (
            <InputAdornment position="start">
              <LockOutlined sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 20 }} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <Tooltip title={show ? 'Hide password' : 'Show password'}>
                <IconButton
                  onClick={() => setShow((v) => !v)}
                  edge="end"
                  size="small"
                  sx={{ color: 'rgba(255,255,255,0.4)', '&:hover': { color: '#a78bfa' } }}
                >
                  {show ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                </IconButton>
              </Tooltip>
            </InputAdornment>
          ),
        }}
      />

      {/* Password strength meter */}
      {showStrength && field.value && (
        <Box sx={{ mt: -0.5, mb: 1, px: 0.5 }}>
          <Box sx={{ display: 'flex', gap: 0.5, mb: 0.5 }}>
            {Array.from({ length: strengthBars }).map((_, i) => {
              const filled = i < strength.score;
              return (
                <Box
                  key={i}
                  sx={{
                    flex: 1,
                    height: 4,
                    borderRadius: 2,
                    bgcolor: filled ? strength.color : 'rgba(255,255,255,0.08)',
                    transition: 'background-color 0.3s ease',
                  }}
                />
              );
            })}
          </Box>
          {strength.label && (
            <Typography
              variant="caption"
              sx={{ color: strength.color, fontWeight: 600, fontSize: '0.7rem' }}
            >
              {strength.label}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
}
