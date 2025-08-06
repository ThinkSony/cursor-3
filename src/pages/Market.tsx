import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  LocationOn as LocationIcon,
  SportsSoccer,
  SportsBasketball,
  SportsTennis,
  SportsBaseball,
  SportsVolleyball
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  image: string;
  location: string;
  description: string;
}

const Market: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openDialog, setOpenDialog] = useState(false);
  const { currentUser } = useAuth();

  // 더미 데이터
  const dummyProducts: Product[] = [
    {
      id: '1',
      title: '나이키 축구화',
      price: 150000,
      category: '축구',
      image: 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=축구화',
      location: '서울시 강남구',
      description: '사용감 적은 나이키 축구화입니다.'
    },
    {
      id: '2',
      title: '농구공',
      price: 50000,
      category: '농구',
      image: 'https://via.placeholder.com/300x200/FF9800/FFFFFF?text=농구공',
      location: '서울시 서초구',
      description: '새로운 농구공입니다.'
    },
    {
      id: '3',
      title: '테니스 라켓',
      price: 200000,
      category: '테니스',
      image: 'https://via.placeholder.com/300x200/2196F3/FFFFFF?text=테니스라켓',
      location: '서울시 마포구',
      description: '프로용 테니스 라켓입니다.'
    }
  ];

  const categories = [
    { value: 'all', label: '전체', icon: null },
    { value: '축구', label: '축구', icon: <SportsSoccer /> },
    { value: '농구', label: '농구', icon: <SportsBasketball /> },
    { value: '테니스', label: '테니스', icon: <SportsTennis /> },
    { value: '야구', label: '야구', icon: <SportsBaseball /> },
    { value: '배구', label: '배구', icon: <SportsVolleyball /> }
  ];

  const filteredProducts = dummyProducts.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = () => {
    if (!currentUser) {
      alert('로그인이 필요합니다.');
      return;
    }
    setOpenDialog(true);
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ pt: 3, pb: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          스포츠 마켓 🏪
        </Typography>
        <Typography variant="body1" color="text.secondary" align="center">
          스포츠 용품을 거래해보세요
        </Typography>
      </Box>

      {/* 검색 및 필터 */}
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="상품을 검색해보세요..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />

        <FormControl fullWidth>
          <InputLabel>카테고리</InputLabel>
          <Select
            value={selectedCategory}
            label="카테고리"
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category) => (
              <MenuItem key={category.value} value={category.value}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {category.icon}
                  {category.label}
                </Box>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* 상품 목록 */}
      {filteredProducts.length === 0 ? (
        <Alert severity="info" sx={{ mt: 2 }}>
          검색 결과가 없습니다.
        </Alert>
      ) : (
        <Grid container spacing={2}>
          {filteredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={product.image}
                  alt={product.title}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" component="h2" gutterBottom>
                    {product.title}
                  </Typography>
                  <Typography variant="h5" color="primary" gutterBottom>
                    ₩{product.price.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {product.description}
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Chip 
                      label={product.category} 
                      size="small" 
                      color="primary" 
                      variant="outlined"
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <LocationIcon fontSize="small" color="action" />
                      <Typography variant="caption" color="text.secondary">
                        {product.location}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* 상품 등록 버튼 */}
      <Fab
        color="primary"
        aria-label="add"
        sx={{ position: 'fixed', bottom: 80, right: 16 }}
        onClick={handleAddProduct}
      >
        <AddIcon />
      </Fab>

      {/* 상품 등록 다이얼로그 */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>상품 등록</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            AI 자동 태깅 기능을 사용하려면 상품 사진을 업로드하세요.
          </Typography>
          <Button variant="outlined" fullWidth>
            사진 업로드
          </Button>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>취소</Button>
          <Button variant="contained">등록</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Market; 