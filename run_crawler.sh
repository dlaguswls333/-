#!/bin/bash

# 웹크롤링 자동 실행 스크립트
echo "🕷️ 웹크롤링 자동 실행 시작..."

# 가상환경 활성화 및 스크립트 실행
source venv/bin/activate && python web_crawler.py

echo "✅ 웹크롤링 완료!"
echo "📄 index.html 파일이 업데이트되었습니다."