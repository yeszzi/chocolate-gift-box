# 🎁 사랑의 초콜릿 선물하기

## 📥 설치 방법

### 1단계: Node.js 설치
- https://nodejs.org 접속
- "macOS 설치 프로그램" 다운로드 & 설치

### 2단계: 패키지 설치
터미널에서 이 폴더로 이동한 후:

```bash
npm install
```

### 3단계: 서버 실행
```bash
npm start
```

### 4단계: 브라우저 열기
```
http://localhost:3000
```

## 🎉 완료!

이제 메시지와 사진을 넣고 짧은 링크를 만들 수 있어요!

예시: `http://localhost:3000/abc123`

---

## 📁 파일 구조
```
chocolate-gift-box/
├── server.js          # 백엔드 서버
├── package.json       # 설정 파일
├── public/
│   └── index.html     # 웹페이지
└── README.md          # 이 파일
```

## 💡 사용 팁

- 링크는 24시간 후 자동 삭제됩니다
- 이미지는 최대 5MB까지 가능해요
- 서버를 끄면 모든 데이터가 사라져요
