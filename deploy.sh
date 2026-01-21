#!/bin/bash

echo "🚀 Vercel 배포를 시작합니다..."

# 웹크롤링 실행 (최신 데이터로 업데이트)
echo "📊 최신 데이터 업데이트 중..."
if [ -d "venv" ]; then
    source venv/bin/activate && python web_crawler.py
    echo "✅ 웹크롤링 완료"
else
    echo "⚠️  가상환경이 없습니다. 웹크롤링을 건너뜁니다."
fi

# Git 상태 확인
echo "📝 Git 상태 확인 중..."
git status

# 변경사항이 있으면 커밋
if ! git diff-index --quiet HEAD --; then
    echo "📤 변경사항을 커밋합니다..."
    git add .
    git commit -m "🔄 자동 업데이트: $(date '+%Y-%m-%d %H:%M:%S')"
    
    # GitHub에 푸시 (자동 배포 트리거)
    echo "🔄 GitHub에 푸시 중..."
    git push origin main
    
    echo "✅ GitHub 푸시 완료 - Vercel 자동 배포가 시작됩니다"
else
    echo "ℹ️  변경사항이 없습니다."
fi

# Vercel CLI로 직접 배포 (선택사항)
echo "🚀 Vercel 직접 배포를 원하시나요? (y/n): "
read -r deploy_choice

if [ "$deploy_choice" = "y" ] || [ "$deploy_choice" = "Y" ]; then
    echo "🚀 Vercel 배포 중..."
    vercel --prod
    echo "✅ Vercel 배포 완료!"
else
    echo "ℹ️  GitHub 자동 배포를 기다리세요."
fi

echo "🎉 배포 프로세스가 완료되었습니다!"
echo "🌐 사이트 확인: https://your-project.vercel.app"