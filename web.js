const express = require('express');
const path = require('path');
const app = express();

// 1. 카페24에서 할당받은 포트(process.env.PORT)를 우선 사용
// 환경 변수가 없을 경우 대비해 확인한 포트 번호(예: 8001)를 기본값으로 설정
const PORT = process.env.PORT || 8004; 

// 2. React 빌드 결과물(build 폴더) 연결
app.use(express.static(path.join(__dirname, 'build')));

// 3. 모든 경로 요청에 대해 index.html 반환 (리액트 라우팅 지원)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});