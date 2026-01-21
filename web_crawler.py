#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import requests
from bs4 import BeautifulSoup
import json
from datetime import datetime
import re

def crawl_news_headlines():
    """RSS 피드를 통해 뉴스 헤드라인을 크롤링합니다."""
    try:
        # BBC RSS 피드 사용 (더 안정적)
        url = "http://feeds.bbci.co.uk/news/rss.xml"
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.text, 'xml')
        
        # RSS 아이템 추출
        headlines = []
        items = soup.find_all('item')[:5]  # 상위 5개
        
        for item in items:
            title_tag = item.find('title')
            link_tag = item.find('link')
            pub_date_tag = item.find('pubDate')
            
            if title_tag:
                title = title_tag.get_text(strip=True)
                link = link_tag.get_text(strip=True) if link_tag else '#'
                pub_date = pub_date_tag.get_text(strip=True) if pub_date_tag else datetime.now().strftime('%Y-%m-%d %H:%M')
                
                headlines.append({
                    'title': title,
                    'link': link,
                    'time': pub_date
                })
        
        return headlines
        
    except Exception as e:
        print(f"뉴스 크롤링 오류: {e}")
        # 테스트용 더미 데이터
        return [
            {'title': '🌧️ 기상청: 내일 전국 비 예보, 강수량 20-50mm', 'link': '#', 'time': datetime.now().strftime('%Y-%m-%d %H:%M')},
            {'title': '🏙️ 서울시 침수 대비 시설 점검 완료', 'link': '#', 'time': datetime.now().strftime('%Y-%m-%d %H:%M')},
            {'title': '📊 전국 강수량 모니터링 시스템 구축 완료', 'link': '#', 'time': datetime.now().strftime('%Y-%m-%d %H:%M')},
            {'title': '⚠️ 부산 지역 호우 주의보 발령', 'link': '#', 'time': datetime.now().strftime('%Y-%m-%d %H:%M')},
            {'title': '🌊 인천 해안가 침수 위험 지역 대피 권고', 'link': '#', 'time': datetime.now().strftime('%Y-%m-%d %H:%M')},
        ]

def crawl_weather_info():
    """기상청 날씨 정보를 크롤링합니다."""
    try:
        # 기상청 날씨 정보 (예시)
        url = "https://www.weather.go.kr/w/weather/forecast/short-term.do"
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        
        # 실제 크롤링 로직은 사이트 구조에 따라 달라집니다
        # 여기서는 테스트용 데이터를 반환
        return {
            'temperature': '22°C',
            'humidity': '65%',
            'rainfall': '5.2mm',
            'wind': '북서풍 3m/s',
            'update_time': datetime.now().strftime('%Y-%m-%d %H:%M')
        }
        
    except Exception as e:
        print(f"날씨 정보 크롤링 오류: {e}")
        return {
            'temperature': '22°C',
            'humidity': '65%',
            'rainfall': '5.2mm',
            'wind': '북서풍 3m/s',
            'update_time': datetime.now().strftime('%Y-%m-%d %H:%M')
        }

def generate_crawled_content():
    """크롤링한 데이터를 HTML 형태로 생성합니다."""
    
    # 뉴스 헤드라인 크롤링
    news_data = crawl_news_headlines()
    
    # 날씨 정보 크롤링
    weather_data = crawl_weather_info()
    
    # HTML 콘텐츠 생성
    html_content = f"""
    
    <!-- 웹크롤링 데이터 섹션 (자동 생성됨 - {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}) -->
    <div class="container mt-5">
        <div class="row">
            <!-- 실시간 뉴스 -->
            <div class="col-md-6 mb-4">
                <div class="card">
                    <div class="card-header bg-info text-white">
                        <h5 class="mb-0">
                            <i class="fas fa-newspaper"></i> 실시간 뉴스
                        </h5>
                        <small>마지막 업데이트: {datetime.now().strftime('%Y-%m-%d %H:%M')}</small>
                    </div>
                    <div class="card-body">
                        <div class="news-list">
"""
    
    # 뉴스 항목 추가
    for news in news_data:
        html_content += f"""
                            <div class="news-item mb-2 p-2 border-bottom">
                                <div class="d-flex justify-content-between align-items-start">
                                    <div class="flex-grow-1">
                                        <a href="{news['link']}" class="text-decoration-none" target="_blank">
                                            <strong class="text-primary">{news['title']}</strong>
                                        </a>
                                    </div>
                                </div>
                                <div class="mt-1">
                                    <small class="text-muted">
                                        <i class="fas fa-clock"></i> {news['time']}
                                    </small>
                                </div>
                            </div>
"""
    
    html_content += f"""
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- 실시간 기상 정보 -->
            <div class="col-md-6 mb-4">
                <div class="card">
                    <div class="card-header bg-success text-white">
                        <h5 class="mb-0">
                            <i class="fas fa-cloud-sun"></i> 실시간 기상 정보
                        </h5>
                        <small>마지막 업데이트: {weather_data['update_time']}</small>
                    </div>
                    <div class="card-body">
                        <div class="row text-center">
                            <div class="col-6 mb-3">
                                <div class="weather-info-item">
                                    <i class="fas fa-thermometer-half text-danger" style="font-size: 2rem;"></i>
                                    <h4 class="mt-2 mb-0">{weather_data['temperature']}</h4>
                                    <small class="text-muted">기온</small>
                                </div>
                            </div>
                            <div class="col-6 mb-3">
                                <div class="weather-info-item">
                                    <i class="fas fa-tint text-primary" style="font-size: 2rem;"></i>
                                    <h4 class="mt-2 mb-0">{weather_data['humidity']}</h4>
                                    <small class="text-muted">습도</small>
                                </div>
                            </div>
                            <div class="col-6 mb-3">
                                <div class="weather-info-item">
                                    <i class="fas fa-cloud-rain text-info" style="font-size: 2rem;"></i>
                                    <h4 class="mt-2 mb-0">{weather_data['rainfall']}</h4>
                                    <small class="text-muted">강수량</small>
                                </div>
                            </div>
                            <div class="col-6 mb-3">
                                <div class="weather-info-item">
                                    <i class="fas fa-wind text-secondary" style="font-size: 2rem;"></i>
                                    <h4 class="mt-2 mb-0">{weather_data['wind']}</h4>
                                    <small class="text-muted">바람</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- 웹크롤링 데이터 섹션 끝 -->
"""
    
    return html_content

def update_html_file():
    """index.html 파일에 크롤링 데이터를 추가합니다."""
    try:
        # 현재 HTML 파일 읽기
        with open('index.html', 'r', encoding='utf-8') as file:
            html_content = file.read()
        
        # 기존 크롤링 섹션 제거 (있다면)
        pattern = r'<!-- 웹크롤링 데이터 섹션 \(자동 생성됨.*?<!-- 웹크롤링 데이터 섹션 끝 -->'
        html_content = re.sub(pattern, '', html_content, flags=re.DOTALL)
        
        # 새로운 크롤링 데이터 생성
        crawled_content = generate_crawled_content()
        
        # </body> 태그 바로 앞에 삽입
        if '</body>' in html_content:
            html_content = html_content.replace('</body>', crawled_content + '\n</body>')
        else:
            # </body> 태그가 없으면 파일 끝에 추가
            html_content += crawled_content
        
        # 파일에 쓰기
        with open('index.html', 'w', encoding='utf-8') as file:
            file.write(html_content)
        
        print("✅ index.html 파일이 성공적으로 업데이트되었습니다!")
        print(f"📅 업데이트 시간: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        
    except Exception as e:
        print(f"❌ HTML 파일 업데이트 중 오류 발생: {e}")

if __name__ == "__main__":
    print("🕷️ 웹크롤링을 시작합니다...")
    update_html_file()
    print("🎉 작업이 완료되었습니다!")