import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Alert, Box, Button, Paper, TextField, Typography } from '@mui/material';
import api from '../services/api';

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [message, setMessage] = React.useState('');
  const [error, setError] = React.useState('');

  const onSubmit = async ({ password, confirmPassword }) => {
    try {
      setError('');
      const response = await api.post(`/auth/reset-password/${token}`, {
        password,
        confirmPassword,
      });
      setMessage(response.data.message);
      setTimeout(() => navigate('/login'), 2500);
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Unable to reset password. Please try again.');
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
          Choose a New Password
        </Typography>
        {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {!message && (
          <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            <TextField
              label="New password"
              type="password"
              fullWidth
              margin="normal"
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
              })}
              error={Boolean(errors.password)}
              helperText={errors.password?.message}
            />
            <TextField
              label="Confirm new password"
              type="password"
              fullWidth
              margin="normal"
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (value) => value === watch('password') || 'Passwords do not match',
              })}
              error={Boolean(errors.confirmPassword)}
              helperText={errors.confirmPassword?.message}
            />
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Reset Password
            </Button>
          </Box>
        )}
        <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
          <Link to="/login">Back to Login</Link>
        </Typography>
      </Paper>
    </Box>
  );
}

export default ResetPassword;
