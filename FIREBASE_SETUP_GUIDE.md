# 🔥 Firebase 설정 가이드

## 🚀 현재 상태

현재 **데모 모드**로 실행 중입니다. 실제 Firebase 설정 없이도 모든 기능을 테스트할 수 있습니다.

## 🧪 데모 모드 특징

### ✅ 작동하는 기능
- **회원가입** (데모 사용자 생성)
- **로그인** (데모 사용자 로그인)
- **Google 로그인** (데모 Google 사용자)
- **음성 인식** 로그인
- **비밀번호 강도** 검사
- **모든 UI 기능**

### ⚠️ 제한사항
- 실제 Firebase 서버와 연결되지 않음
- 데이터가 영구 저장되지 않음
- 페이지 새로고침 시 로그인 상태 초기화

## 🔧 실제 Firebase 설정 (선택사항)

실제 Firebase를 사용하려면 다음 단계를 따르세요:

### 1. Firebase 프로젝트 생성
1. [Firebase Console](https://console.firebase.google.com/) 접속
2. **프로젝트 추가** 클릭
3. 프로젝트 이름: `yago-sports`
4. **Google Analytics** 선택 (선택사항)
5. **프로젝트 생성** 완료

### 2. Authentication 설정
1. **Authentication** → **시작하기**
2. **Sign-in method** 탭
3. **이메일/비밀번호** 활성화
4. **Google** 활성화
5. **프로젝트 지원 이메일** 설정

### 3. 환경 변수 설정
프로젝트 루트에 `.env` 파일 생성:

```env
VITE_FIREBASE_API_KEY=your_actual_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Firebase 설정 정보 찾기
1. **프로젝트 설정** (⚙️ 아이콘)
2. **일반** 탭
3. **내 앱** 섹션에서 **웹 앱** 추가
4. 설정 정보 복사

## 🎮 데모 모드 테스트

현재 데모 모드에서 다음을 테스트할 수 있습니다:

### 회원가입 테스트
1. `http://localhost:5176/register` 접속
2. 이메일: `test@example.com`
3. 비밀번호: `Test123!`
4. **회원가입** 버튼 클릭
5. 성공 메시지 확인

### 로그인 테스트
1. `http://localhost:5176/login` 접속
2. 위에서 생성한 계정으로 로그인
3. 홈 페이지로 자동 이동 확인

### 음성 인식 테스트
1. 이메일 필드 옆 **마이크 버튼** 클릭
2. **"test at example dot com"** 말하기
3. 음성 인식 결과 확인

### Google 로그인 테스트
1. **"Google로 로그인"** 버튼 클릭
2. 데모 Google 사용자로 자동 로그인

## 🔄 실제 Firebase로 전환

데모 모드에서 실제 Firebase로 전환하려면:

1. **Firebase 프로젝트** 생성 (위 가이드 참조)
2. **환경 변수** 설정
3. **개발 서버 재시작**
4. 데모 모드 안내 메시지 사라짐 확인

## 🛠️ 문제 해결

### 회원가입 실패
- **데모 모드**: 정상 작동해야 함
- **실제 Firebase**: 환경 변수 확인

### Google 로그인 실패
- **데모 모드**: 정상 작동해야 함
- **실제 Firebase**: OAuth 동의 화면 설정 확인

### 음성 인식 실패
- 브라우저 마이크 권한 확인
- HTTPS 환경에서만 작동 (배포 시)

---

**야고 스포츠** - 데모 모드로 안전하게 테스트하세요! 🧪 