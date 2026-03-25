import React, { useState } from 'react';
import axios from 'axios';
import {
  TextField,
  Button,
  Card,
  Container,
  Alert,
  CircularProgress
} from '@mui/material';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:3001/api/login', {
        email,
        password
      });

      localStorage.setItem('token', res.data.token);

      window.location.href = "/dashboard";
    } catch (err) {
      setError("Invalid credentials ❌");
    }

    setLoading(false);
  };

  return (
    <div style={{ backgroundColor: '#87CEFA', minHeight: '100vh' }}>
      <Container style={{ paddingTop: '120px' }}>

        <h1 style={{ textAlign: 'center', fontStyle: 'italic' }}>
          JWT Login
        </h1>

        <Card sx={{
          padding: 4,
          marginTop: 5,
          borderRadius: '15px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
          textAlign: 'center'
        }}>

          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            label="Email"
            fullWidth
            margin="normal"
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            onChange={(e) => setPassword(e.target.value)}
          />

          <br />

          <Button
            variant="contained"
            fullWidth
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : "Login"}
          </Button>

        </Card>
      </Container>
    </div>
  );
}

export default Login;