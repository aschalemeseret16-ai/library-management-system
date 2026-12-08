import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Box, Button, TextField, Typography, Paper, Alert } from '@mui/material';
import api from '../services/api';

function ForgotPassword() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [message, setMessage] = React.useState('');
  const [resetLink, setResetLink] = React.useState('');
  const [error, setError] = React.useState('');
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      setError('');
      setMessage('');
      setResetLink('');
      const response = await api.post('/auth/forgot-password', {
        email: data.email,
      });
      setMessage(response.data.message || 'Password reset link sent to your email');
      setResetLink(response.data.resetLink || '');
      if (!response.data.resetLink) {
        setTimeout(() => navigate('/login'), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to send reset link');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f4f7fb',
        padding: 2,
      }}
    >
      <Paper sx={{ width: 360, p: 4, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h5" sx={{ mb: 2, textAlign: 'center' }}>
          Reset Password
        </Typography>
        {message && (
          <Alert severity={resetLink ? 'warning' : 'success'} sx={{ mb: 2 }}>
            {message}
            {resetLink && (
              <>
                <br />
                <Link to={resetLink}>Open the password reset form</Link>
              </>
            )}
          </Alert>
        )}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            placeholder="Enter your registered email"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' },
            })}
            error={Boolean(errors.email)}
            helperText={errors.email?.message}
          />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            Send Reset Link
          </Button>
        </Box>
        <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
          Remember your password? <Link to="/login">Back to Login</Link>
        </Typography>
      </Paper>
    </Box>
  );
}

export default ForgotPassword;
