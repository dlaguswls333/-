# 🌧️ Global Rainfall Monitoring System

실시간 강수량 모니터링 시스템 - 전 세계 강수량 데이터를 실시간으로 모니터링하고 침수 위험을 예측하는 웹 애플리케이션

## 🚀 Live Demo

**배포된 사이트**: [https://your-project.vercel.app](https://your-project.vercel.app)

## ✨ 주요 기능

### 🌍 글로벌 위치 선택
- GDP 상위 16개국 지원
- 주요 도시 및 행정구 선택
- 실시간 위치 기반 데이터 표시

### 📊 실시간 모니터링
- **현재 기온 및 강수량** 표시
- **시간당/총 강수량** 추적
- **위험도 자동 계산** (안전/주의/위험)

### 🚨 경고 시스템
- **위험 경보**: 시간당 30mm 이상
- **비상사태**: 시간당 40mm 이상
- **자동 119 연결** 기능

### 📱 현장 정보 시스템
- **시민 제보**: 실시간 침수 신고
- **침수 이력**: 과거 침수 데이터
- **센서 모니터링**: 하수도 수위 실시간 추적

### 📰 웹크롤링 데이터
- **실시간 뉴스**: 기상 관련 최신 뉴스
- **기상 정보**: 온도, 습도, 바람 정보
- **자동 업데이트**: 30분마다 데이터 갱신

## 🛠️ 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **UI Framework**: Bootstrap 5.3
- **Icons**: Font Awesome 6.0
- **Backend**: Python (웹크롤링)
- **Deployment**: Vercel
- **Data Sources**: 
  - BBC RSS Feed
  - 모의 센서 데이터
  - 공공 API 연동 준비

## 📦 설치 및 실행

### 로컬 개발 환경

```bash
# 저장소 클론
git clone https://github.com/yourusername/global-rainfall-monitoring.git
cd global-rainfall-monitoring

# 로컬 서버 실행
python3 -m http.server 8000

# 브라우저에서 접속
open http://localhost:8000
```

### 웹크롤링 기능 사용

```bash
# 가상환경 생성
python3 -m venv venv
source venv/bin/activate

# 의존성 설치
pip install requests beautifulsoup4 lxml

# 웹크롤링 실행
python web_crawler.py

# 자동 실행 설정
python setup_cron.py
```

## 🚀 Vercel 배포

### 1. Vercel CLI 설치
```bash
npm i -g vercel
```

### 2. 배포 실행
```bash
vercel --prod
```

### 3. 자동 배포 설정
- GitHub 저장소와 연결
- `main` 브랜치 푸시 시 자동 배포

## 📱 사용 방법

1. **위치 선택**: 상단의 "위치 선택" 버튼 클릭
2. **국가/도시 선택**: 드롭다운에서 원하는 위치 선택
3. **데이터 확인**: 실시간 강수량 및 위험도 확인
4. **현장 정보**: 시민 제보, 침수 이력, 센서 데이터 확인
5. **뉴스 확인**: 페이지 하단의 실시간 뉴스 및 기상 정보

## 🔧 커스터마이징

### 새로운 도시 추가
`index.html`의 `cityDistricts` 객체에 새로운 도시 데이터 추가

### 웹크롤링 소스 변경
`web_crawler.py`의 크롤링 함수 수정

### 디자인 변경
CSS 스타일 및 Bootstrap 클래스 수정

## 📊 데이터 소스

- **뉴스**: BBC RSS Feed
- **기상 정보**: OpenWeatherMap API (연동 준비)
- **행정구역**: 공공데이터포털
- **재난 정보**: 국민재난안전포털 (연동 준비)

## 🔒 보안 및 성능

- **CSP 헤더** 적용
- **HTTPS** 강제 사용
- **반응형 디자인** 지원
- **모바일 최적화**
- **빠른 로딩** (정적 사이트)

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 연락처

- **개발자**: Your Name
- **이메일**: your.email@example.com
- **프로젝트 링크**: [https://github.com/yourusername/global-rainfall-monitoring](https://github.com/yourusername/global-rainfall-monitoring)

## 🙏 감사의 말

- [Bootstrap](https://getbootstrap.com/) - UI 프레임워크
- [Font Awesome](https://fontawesome.com/) - 아이콘
- [BBC](https://www.bbc.com/) - 뉴스 RSS 피드
- [Vercel](https://vercel.com/) - 호스팅 플랫폼

---

⭐ 이 프로젝트가 도움이 되었다면 스타를 눌러주세요!