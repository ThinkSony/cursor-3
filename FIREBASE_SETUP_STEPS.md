# 🔥 실제 Firebase 설정 단계별 가이드

## 📋 **1단계: Firebase 프로젝트 생성**

### 1.1 Firebase Console 접속
- [Firebase Console](https://console.firebase.google.com/) 접속
- Google 계정으로 로그인

### 1.2 프로젝트 생성
1. **"프로젝트 추가"** 버튼 클릭
2. **프로젝트 이름**: `yago-sports` (또는 원하는 이름)
3. **Google Analytics** 활성화 (선택사항, 추천)
4. **"프로젝트 생성"** 클릭

### 1.3 프로젝트 설정
1. **프로젝트 설정** (⚙️ 아이콘) 클릭
2. **일반** 탭에서 **"웹 앱에 Firebase 추가"** 클릭
3. **앱 닉네임**: `yago-sports-web`
4. **"앱 등록"** 클릭

## 🔐 **2단계: Authentication 설정**

### 2.1 Authentication 활성화
1. **Authentication** → **"시작하기"** 클릭
2. **Sign-in method** 탭으로 이동

### 2.2 이메일/비밀번호 활성화
1. **"이메일/비밀번호"** 클릭
2. **"사용 설정"** 토글 ON
3. **"저장"** 클릭

### 2.3 Google 로그인 활성화
1. **"Google"** 클릭
2. **"사용 설정"** 토글 ON
3. **프로젝트 지원 이메일** 선택
4. **"저장"** 클릭

## ⚙️ **3단계: 환경 변수 설정**

### 3.1 Firebase 설정 정보 복사
Firebase Console에서 웹 앱 설정 정보를 복사:

```javascript
// Firebase 설정 정보 (src/firebase/config.ts에서 사용)
const firebaseConfig = {
  apiKey: "AIzaSyC...", // 실제 API 키
  authDomain: "yago-sports.firebaseapp.com",
  projectId: "yago-sports",
  storageBucket: "yago-sports.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### 3.2 .env 파일 생성
프로젝트 루트에 `.env` 파일 생성:

```env
# Firebase 설정
VITE_FIREBASE_API_KEY=AIzaSyC...your_actual_api_key
VITE_FIREBASE_AUTH_DOMAIN=yago-sports.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=yago-sports
VITE_FIREBASE_STORAGE_BUCKET=yago-sports.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 3.3 .env 파일 보안
```bash
# .gitignore에 추가 (이미 되어 있음)
.env
.env.local
.env.production
```

## 🔄 **4단계: 개발 서버 재시작**

### 4.1 현재 서버 중지
```bash
# 터미널에서 Ctrl+C로 서버 중지
```

### 4.2 환경 변수 로드 확인
```bash
# 개발 서버 재시작
npm run dev
```

### 4.3 데모 모드 해제 확인
- 브라우저에서 `http://localhost:5176/register` 접속
- **"🧪 데모 모드"** 안내 메시지가 사라졌는지 확인

## ✅ **5단계: 테스트**

### 5.1 회원가입 테스트
1. `http://localhost:5176/register` 접속
2. 실제 이메일과 비밀번호로 회원가입
3. Firebase Console에서 **Authentication** → **Users** 탭에서 사용자 확인

### 5.2 로그인 테스트
1. `http://localhost:5176/login` 접속
2. 생성한 계정으로 로그인
3. 홈 페이지로 자동 이동 확인

### 5.3 Google 로그인 테스트
1. **"Google로 로그인"** 버튼 클릭
2. 실제 Google 계정으로 로그인
3. Firebase Console에서 Google 사용자 확인

## 🛠️ **문제 해결**

### 환경 변수 로드 안됨
```bash
# .env 파일 경로 확인
ls -la .env

# 환경 변수 확인 (개발 서버 재시작 후)
echo $VITE_FIREBASE_API_KEY
```

### Firebase 초기화 오류
```javascript
// src/firebase/config.ts에서 설정 확인
console.log('Firebase Config:', firebaseConfig);
```

### Authentication 오류
- Firebase Console에서 **Authentication** → **Sign-in method** 확인
- **이메일/비밀번호** 및 **Google** 활성화 상태 확인

### Google 로그인 오류
- **OAuth 동의 화면** 설정 확인
- **승인된 도메인**에 `localhost` 추가

## 🔒 **보안 주의사항**

### API 키 보안
- `.env` 파일을 절대 Git에 커밋하지 않음
- 프로덕션에서는 환경 변수 사용
- Firebase Security Rules 설정

### 도메인 제한
- Firebase Console에서 **승인된 도메인** 설정
- 개발: `localhost`, `127.0.0.1`
- 프로덕션: 실제 도메인

---

**야고 스포츠** - 실제 Firebase로 안전하게 운영하세요! 🚀 