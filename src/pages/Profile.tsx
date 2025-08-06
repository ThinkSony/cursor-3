import React from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Alert
} from '@mui/material';
import {
  Person as PersonIcon,
  ShoppingBag as ShoppingBagIcon,
  Favorite as FavoriteIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  LocationOn as LocationIcon
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('로그아웃 실패:', error);
    }
  };

  if (!currentUser) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ pt: 3, textAlign: 'center' }}>
          <Alert severity="warning">
            로그인이 필요합니다.
          </Alert>
          <Button 
            variant="contained" 
            onClick={() => navigate('/login')}
            sx={{ mt: 2 }}
          >
            로그인하기
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{ pt: 3, pb: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          프로필 👤
        </Typography>
      </Box>

      {/* 사용자 정보 카드 */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ textAlign: 'center' }}>
          <Avatar
            sx={{ 
              width: 80, 
              height: 80, 
              mx: 'auto', 
              mb: 2,
              bgcolor: 'primary.main',
              fontSize: '2rem'
            }}
          >
            {currentUser.email?.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="h6" gutterBottom>
            {currentUser.displayName || '사용자'}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {currentUser.email}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5, mt: 1 }}>
            <LocationIcon fontSize="small" color="action" />
            <Typography variant="caption" color="text.secondary">
              위치 정보 없음
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* 메뉴 리스트 */}
      <Card>
        <List>
          <ListItem button onClick={() => navigate('/market')}>
            <ListItemIcon>
              <ShoppingBagIcon />
            </ListItemIcon>
            <ListItemText 
              primary="내 상품" 
              secondary="등록한 상품 관리"
            />
          </ListItem>
          
          <Divider />
          
          <ListItem button>
            <ListItemIcon>
              <FavoriteIcon />
            </ListItemIcon>
            <ListItemText 
              primary="관심 상품" 
              secondary="찜한 상품 보기"
            />
          </ListItem>
          
          <Divider />
          
          <ListItem button>
            <ListItemIcon>
              <SettingsIcon />
            </ListItemIcon>
            <ListItemText 
              primary="설정" 
              secondary="앱 설정 및 개인정보"
            />
          </ListItem>
          
          <Divider />
          
          <ListItem button onClick={handleLogout}>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText 
              primary="로그아웃" 
              secondary="계정에서 로그아웃"
            />
          </ListItem>
        </List>
      </Card>

      {/* 앱 정보 */}
      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          야고 스포츠 v1.0.0
        </Typography>
        <Typography variant="caption" color="text.secondary" display="block">
          스포츠 용품 거래의 새로운 경험
        </Typography>
      </Box>
    </Container>
  );
};

export default Profile; 