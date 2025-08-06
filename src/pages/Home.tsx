import React from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Button,
  Container 
} from '@mui/material';
import { 
  SportsSoccer, 
  SportsBasketball, 
  SportsTennis,
  Mic as MicIcon 
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const sportsCategories = [
    { name: '축구', icon: <SportsSoccer />, color: '#4CAF50' },
    { name: '농구', icon: <SportsBasketball />, color: '#FF9800' },
    { name: '테니스', icon: <SportsTennis />, color: '#2196F3' },
  ];

  return (
    <Container maxWidth="sm">
      <Box sx={{ pt: 3, pb: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          야고 스포츠 🏃‍♂️
        </Typography>
        <Typography variant="body1" color="text.secondary" align="center" gutterBottom>
          스포츠 용품 거래의 새로운 경험
        </Typography>
      </Box>

      {!currentUser && (
        <Card sx={{ mb: 3, bgcolor: 'primary.main', color: 'white' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              로그인하고 시작하세요!
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              음성 인식 로그인으로 더욱 편리하게
            </Typography>
            <Button 
              variant="contained" 
              color="secondary"
              onClick={() => navigate('/login')}
              startIcon={<MicIcon />}
            >
              음성으로 로그인
            </Button>
          </CardContent>
        </Card>
      )}

      <Typography variant="h6" gutterBottom>
        스포츠 카테고리
      </Typography>
      
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {sportsCategories.map((sport) => (
          <Grid item xs={4} key={sport.name}>
            <Card 
              sx={{ 
                textAlign: 'center', 
                cursor: 'pointer',
                '&:hover': { transform: 'scale(1.05)' },
                transition: 'transform 0.2s'
              }}
              onClick={() => navigate('/market')}
            >
              <CardContent>
                <Box sx={{ color: sport.color, fontSize: '2rem', mb: 1 }}>
                  {sport.icon}
                </Box>
                <Typography variant="body2">
                  {sport.name}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            🎯 AI 자동 태깅
          </Typography>
          <Typography variant="body2" color="text.secondary">
            상품 사진을 업로드하면 AI가 자동으로 스포츠 종목과 상품 정보를 인식합니다.
          </Typography>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            📍 위치 기반 서비스
          </Typography>
          <Typography variant="body2" color="text.secondary">
            내 주변의 스포츠 용품을 쉽게 찾아보세요.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Home; 