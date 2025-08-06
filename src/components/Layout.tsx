import React from 'react';
import { Box, BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { 
  Home as HomeIcon, 
  Store as StoreIcon, 
  Person as PersonIcon,
  Login as LoginIcon 
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser } = useAuth();

  const getCurrentTab = () => {
    switch (location.pathname) {
      case '/':
        return 0;
      case '/market':
        return 1;
      case '/profile':
        return 2;
      case '/login':
        return 3;
      default:
        return 0;
    }
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    switch (newValue) {
      case 0:
        navigate('/');
        break;
      case 1:
        navigate('/market');
        break;
      case 2:
        if (currentUser) {
          navigate('/profile');
        } else {
          navigate('/login');
        }
        break;
      case 3:
        navigate('/login');
        break;
    }
  };

  return (
    <Box sx={{ pb: 7, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ flex: 1 }}>
        {children}
      </Box>
      
      <Paper 
        sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} 
        elevation={3}
      >
        <BottomNavigation
          value={getCurrentTab()}
          onChange={handleTabChange}
          showLabels
        >
          <BottomNavigationAction 
            label="홈" 
            icon={<HomeIcon />} 
          />
          <BottomNavigationAction 
            label="마켓" 
            icon={<StoreIcon />} 
          />
          <BottomNavigationAction 
            label={currentUser ? "프로필" : "로그인"} 
            icon={currentUser ? <PersonIcon /> : <LoginIcon />} 
          />
        </BottomNavigation>
      </Paper>
    </Box>
  );
};

export default Layout; 