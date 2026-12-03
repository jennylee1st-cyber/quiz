// =========================================================
// Firebase Realtime Database 연결 설정 파일
// Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에서 복사한 값을 넣으세요.
// =========================================================

const firebaseConfig = {
  apiKey: "AIzaSyBI0YlkUNx4pv1XcU0pFpDK-ztv0hbInl8",
  authDomain: "quiz1-4ce31.firebaseapp.com",
  databaseURL: "https://quiz1-4ce31-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "quiz1-4ce31",
  storageBucket: "quiz1-4ce31.firebasestorage.app",
  messagingSenderId: "774820252061",
  appId: "1:774820252061:web:3f0b8d060276a725000774"
};

// Firebase 앱 초기화
firebase.initializeApp(firebaseConfig);

// 실시간 데이터베이스(Realtime Database) 객체를 전역 변수 db로 생성
const db = firebase.database();