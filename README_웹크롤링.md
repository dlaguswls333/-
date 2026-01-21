# 웹크롤링 자동화 시스템

이 시스템은 파이썬을 사용하여 웹사이트에서 데이터를 크롤링하고, 그 결과를 `index.html` 파일의 최하단에 자동으로 추가하는 기능을 제공합니다.

## 📁 파일 구조

```
프로젝트/
├── index.html              # 메인 HTML 파일
├── web_crawler.py          # 웹크롤링 메인 스크립트
├── run_crawler.sh          # 실행 스크립트 (배치)
├── setup_cron.py           # 크론 작업 설정 스크립트
├── venv/                   # 파이썬 가상환경
└── crawler.log             # 크롤링 로그 파일 (자동 생성)
```

## 🚀 사용 방법

### 1. 수동 실행
```bash
# 한 번만 실행
./run_crawler.sh

# 또는 직접 파이썬 실행
source venv/bin/activate && python web_crawler.py
```

### 2. 자동 실행 설정 (크론 작업)
```bash
# 크론 작업 설정 도구 실행
python3 setup_cron.py
```

## 🔧 설정 옵션

### 크롤링 주기 변경
`setup_cron.py`에서 크론 표현식을 수정하여 실행 주기를 변경할 수 있습니다:

- `*/30 * * * *` - 매 30분마다 실행
- `*/10 * * * *` - 매 10분마다 실행  
- `0 * * * *` - 매 시간 정각에 실행
- `0 */2 * * *` - 2시간마다 실행

### 크롤링 대상 사이트 변경
`web_crawler.py` 파일에서 다음 함수들을 수정하여 다른 사이트를 크롤링할 수 있습니다:

- `crawl_news_headlines()` - 뉴스 사이트 크롤링
- `crawl_weather_info()` - 날씨 정보 크롤링

## 📊 크롤링되는 데이터

현재 시스템은 다음 데이터를 크롤링합니다:

### 1. 실시간 뉴스
- BBC RSS 피드에서 최신 뉴스 5개
- 제목, 링크, 발행 시간 포함

### 2. 기상 정보
- 기온, 습도, 강수량, 바람 정보
- 현재는 테스트 데이터 사용 (실제 API 연동 가능)

## 🛠️ 커스터마이징

### 새로운 크롤링 소스 추가

1. `web_crawler.py`에 새로운 함수 추가:
```python
def crawl_new_source():
    # 크롤링 로직 구현
    return data
```

2. `generate_crawled_content()` 함수에서 새 데이터 사용:
```python
new_data = crawl_new_source()
# HTML 생성 로직에 추가
```

### HTML 템플릿 수정

`generate_crawled_content()` 함수에서 HTML 템플릿을 수정하여 디자인을 변경할 수 있습니다.

## 📝 로그 확인

```bash
# 실시간 로그 확인
tail -f crawler.log

# 전체 로그 확인
cat crawler.log
```

## 🔍 문제 해결

### 크론 작업이 실행되지 않는 경우
```bash
# 크론 작업 확인
crontab -l

# 크론 서비스 상태 확인 (Linux)
sudo systemctl status cron

# 크론 로그 확인 (macOS)
tail -f /var/log/system.log | grep cron
```

### 파이썬 라이브러리 오류
```bash
# 가상환경 재생성
rm -rf venv
python3 -m venv venv
source venv/bin/activate
pip install requests beautifulsoup4 lxml
```

### 권한 오류
```bash
# 실행 권한 부여
chmod +x run_crawler.sh
chmod +x setup_cron.py
```

## 🔒 보안 고려사항

1. **User-Agent 설정**: 웹사이트 차단을 방지하기 위해 적절한 User-Agent 사용
2. **요청 간격**: 과도한 요청으로 인한 IP 차단 방지
3. **에러 처리**: 네트워크 오류 시 안전한 폴백 데이터 제공

## 📈 확장 가능성

- **데이터베이스 연동**: 크롤링 데이터를 DB에 저장
- **API 연동**: 실제 날씨/뉴스 API 사용
- **알림 시스템**: 중요한 정보 발견 시 알림 발송
- **웹 인터페이스**: 크롤링 설정을 위한 웹 관리 페이지

## 📞 지원

문제가 발생하거나 기능 추가가 필요한 경우, 개발자에게 문의하세요.