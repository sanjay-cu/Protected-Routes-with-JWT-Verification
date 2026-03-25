import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Card } from '@mui/material';

function Dashboard() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:3001/api/protected', {
          headers: {
            authorization: localStorage.getItem('token')
          }
        });

        setMessage(res.data.message);
      } catch {
        alert("Unauthorized");
        window.location.href = "/";
      }
    };

    fetchData();
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = "/";
  };

  return (
    <div style={{ backgroundColor: '#87CEFA', minHeight: '100vh', padding: '20px' }}>

      <h1 style={{ textAlign: 'center', fontStyle: 'italic' }}>
        Dashboard
      </h1>

      <Card sx={{
        padding: 3,
        marginTop: 5,
        textAlign: 'center',
        borderRadius: '15px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.3)'
      }}>
        <h2>{message}</h2>

        <Button variant="contained" color="error" onClick={logout}>
          Logout
        </Button>
      </Card>

    </div>
  );
}

export default Dashboard;