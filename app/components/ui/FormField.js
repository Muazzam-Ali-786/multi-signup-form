'use client';

import { TextField, InputAdornment } from '@mui/material';
import { useField } from 'formik';

export const fieldSx = {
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
    '&.Mui-disabled': {
      background: 'rgba(255,255,255,0.02)',
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255,255,255,0.45)',
    fontFamily: 'inherit',
    // Shrunk state — label centered ON the border line
    '&.MuiInputLabel-shrink': {
      transform: 'translate(14px, -9px) scale(0.75)',
    },
    '&.Mui-focused': { color: '#a78bfa' },
    '&.Mui-error': { color: '#f44336' },
  },
  '& .MuiFormHelperText-root': {
    color: 'rgba(255,255,255,0.45)',
    fontFamily: 'inherit',
    marginLeft: 0,
    '&.Mui-error': { color: '#f44336' },
  },
  '& .MuiSelect-icon': {
    color: 'rgba(255,255,255,0.4)',
  },
  '& .MuiInputBase-input': {
    color: 'white',
  },
  '& input[type="date"]': {
    colorScheme: 'dark',
  },
};

/**
 * Reusable MUI TextField connected to Formik
 */
export default function FormField({
  name,
  label,
  icon: Icon,
  InputProps,
  inputProps,
  InputLabelProps,
  ...props
}) {
  const [field, meta] = useField(name);
  const hasError = Boolean(meta.touched && meta.error);

  // Check if it's a date field and empty to hide the mm/dd/yyyy placeholder
  const isDate = props.type === 'date';
  const hideDatePlaceholder = isDate && !field.value;

  return (
    <TextField
      {...field}
      {...props}
      label={label}
      error={hasError}
      helperText={hasError ? meta.error : props.helperText || ' '}
      fullWidth
      InputLabelProps={InputLabelProps}
      inputProps={inputProps}
      sx={[
        fieldSx,
        hideDatePlaceholder && {
          '& input[type="date"]:not(:focus)::-webkit-datetime-edit': {
            color: 'transparent',
          },
        },
      ]}
      InputProps={{
        startAdornment: Icon ? (
          <InputAdornment position="start">
            <Icon sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 20 }} />
          </InputAdornment>
        ) : undefined,
        ...InputProps,
      }}
    />
  );
}
