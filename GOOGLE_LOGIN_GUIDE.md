# 🔐 Google 로그인 설정 가이드

## 🚀 현재 구현된 기능

### ✅ 완료된 기능
- **Google OAuth 2.0** 연동
- **Firebase Auth** 통합
- **팝업 방식** 로그인
- **에러 처리** 개선
- **로딩 상태** 표시
- **Google 브랜딩** 스타일

### 🎯 주요 특징
- **이메일 & 프로필** 스코프 자동 요청
- **계정 선택** 프롬프트 표시
- **상세한 에러 메시지** 제공
- **반응형 디자인** 지원

## 🔧 Firebase 설정 (필요시)

### 1. Firebase Console 설정
1. [Firebase Console](https://console.firebase.google.com/) 접속
2. 프로젝트 선택 또는 새 프로젝트 생성
3. **Authentication** → **Sign-in method** 이동
4. **Google** 제공업체 활성화
5. **프로젝트 지원 이메일** 설정

### 2. OAuth 동의 화면 설정
1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. **API 및 서비스** → **OAuth 동의 화면**
3. 앱 정보 설정
4. **테스트 사용자** 추가 (개발 중)

### 3. 환경 변수 설정
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## 🎮 사용 방법

### 로그인 페이지
1. `http://localhost:5174/login` 접속
2. **"Google로 로그인"** 버튼 클릭
3. Google 계정 선택 또는 로그인
4. 권한 승인
5. 자동으로 홈 페이지로 이동

### 회원가입 페이지
1. `http://localhost:5174/register` 접속
2. **"Google로 회원가입"** 버튼 클릭
3. Google 계정 선택 또는 로그인
4. 권한 승인
5. 자동으로 홈 페이지로 이동

## 🛠️ 에러 해결

### 팝업 차단
```
에러: "팝업이 차단되었습니다. 팝업 차단을 해제해주세요."
해결: 브라우저 팝업 차단 설정 해제
```

### 네트워크 오류
```
에러: "네트워크 연결을 확인해주세요."
해결: 인터넷 연결 확인
```

### 로그인 창 닫힘
```
에러: "로그인 창이 닫혔습니다. 다시 시도해주세요."
해결: 다시 로그인 버튼 클릭
```

## 🎨 UI 개선사항

### Google 브랜딩
- **Google 파란색** (#4285f4) 테두리
- **호버 효과** 추가
- **로딩 상태** 표시
- **일관된 스타일** 적용

### 사용자 경험
- **명확한 에러 메시지**
- **로딩 인디케이터**
- **반응형 디자인**
- **접근성 고려**

## 🔮 향후 개선 계획

1. **Apple 로그인** 추가
2. **소셜 로그인 통합** 관리
3. **사용자 프로필** 자동 생성
4. **로그인 히스토리** 추적

---

**야고 스포츠** - 안전하고 편리한 구글 로그인 🚀 