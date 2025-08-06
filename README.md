# 야고 스포츠 🏃‍♂️

스포츠 용품 거래의 새로운 경험을 제공하는 플랫폼입니다.

## 🚀 주요 기능

### 1순위: 핵심 인프라 구축 ✅
- [x] Firebase 프로젝트 설정
- [x] React Router 설정
- [x] 하단 탭 네비게이션
- [x] 반응형 레이아웃

### 2순위: 사용자 인증 시스템 ✅
- [x] Firebase Auth 연동
- [x] 이메일/비밀번호 로그인
- [x] Google 소셜 로그인
- [x] 음성 인식 로그인 (Web Speech API)

### 3순위: 스포츠 마켓 핵심 기능 ✅
- [x] 상품 목록 및 필터링
- [x] 검색 기능
- [x] 카테고리별 분류
- [x] 상품 등록 UI (AI 자동 태깅 준비)

### 4순위: 위치 기반 서비스 (예정)
- [ ] GPS 위치 수집
- [ ] Kakao Maps API 연동
- [ ] 반경 기반 필터링

### 5순위: 음성 기능 고도화 (예정)
- [ ] TTS 음성 안내
- [ ] 주요 액션별 음성 피드백

### 6순위: 배포 및 최적화 (예정)
- [ ] Netlify 배포
- [ ] 성능 최적화

## 🛠 기술 스택

- **Frontend**: React 18 + TypeScript
- **UI Framework**: Material-UI (MUI)
- **Routing**: React Router DOM
- **Backend**: Firebase
  - Authentication
  - Firestore (데이터베이스)
  - Storage (파일 저장)
- **음성 인식**: Web Speech API
- **빌드 도구**: Vite

## 📱 주요 페이지

1. **홈** (`/`) - 플랫폼 소개 및 스포츠 카테고리
2. **로그인** (`/login`) - 음성 인식 로그인 지원
3. **회원가입** (`/register`) - 이메일 및 Google 로그인
4. **마켓** (`/market`) - 스포츠 용품 거래
5. **프로필** (`/profile`) - 사용자 정보 및 설정

## 🎯 핵심 특징

### 🎤 음성 인식 로그인
- Web Speech API를 활용한 음성 입력
- 이메일 주소 음성 인식 지원
- 실시간 음성 피드백

### 🎯 AI 자동 태깅 (준비 중)
- OpenAI Vision API 연동 예정
- 상품 사진 자동 분석
- 스포츠 종목 및 상품 정보 자동 태깅

### 📍 위치 기반 서비스 (준비 중)
- 사용자 위치 기반 상품 추천
- 근처 거래 상품 필터링

## 🚀 시작하기

### 1. 프로젝트 클론
```bash
git clone [repository-url]
cd yago-sports
```

### 2. 의존성 설치
```bash
npm install
```

### 3. Firebase 설정 (선택사항)
현재 **데모 모드**로 실행 중입니다. 실제 Firebase를 사용하려면:

1. **Firebase 프로젝트 생성**
   - [Firebase Console](https://console.firebase.google.com/) 접속
   - 프로젝트 생성 및 웹 앱 추가

2. **환경 변수 설정**
   ```bash
   # .env 파일 생성
   echo "VITE_FIREBASE_API_KEY=your_actual_api_key" > .env
   echo "VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com" >> .env
   echo "VITE_FIREBASE_PROJECT_ID=your_project_id" >> .env
   echo "VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com" >> .env
   echo "VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id" >> .env
   echo "VITE_FIREBASE_APP_ID=your_app_id" >> .env
   ```

3. **개발 서버 재시작**
   ```bash
   npm run dev
   ```

자세한 설정 방법은 `FIREBASE_SETUP_STEPS.md` 파일을 참조하세요.

### 4. 개발 서버 실행
```bash
npm run dev
```

### 5. 빌드
```bash
npm run build
```

## 🔧 환경 변수 설정

`.env` 파일을 생성하고 다음 변수들을 설정하세요:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# OpenAI Configuration (for AI features)
VITE_OPENAI_API_KEY=your_openai_api_key_here

# Kakao Maps API (for location services)
VITE_KAKAO_MAPS_API_KEY=your_kakao_maps_api_key_here
```

## 📱 반응형 디자인

- 모바일 우선 디자인
- 하단 탭 네비게이션
- 터치 친화적 UI
- 다양한 화면 크기 지원

## 🔮 향후 계획

1. **AI 기능 강화**
   - OpenAI Vision API 연동
   - 상품 자동 분류 및 태깅

2. **위치 서비스**
   - Kakao Maps API 연동
   - 실시간 위치 기반 상품 추천

3. **음성 기능 확장**
   - TTS 음성 안내
   - 음성 검색 기능

4. **성능 최적화**
   - 이미지 최적화
   - 코드 스플리팅
   - PWA 지원

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해주세요.

---

**야고 스포츠** - 스포츠 용품 거래의 새로운 경험 🏃‍♂️ 