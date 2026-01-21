#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import os
import subprocess
from pathlib import Path

def setup_cron_job():
    """크론 작업을 설정하여 정기적으로 웹크롤링을 실행합니다."""
    
    # 현재 디렉토리 경로
    current_dir = Path.cwd()
    script_path = current_dir / "run_crawler.sh"
    
    # 크론 작업 명령어 (매 30분마다 실행)
    cron_command = f"*/30 * * * * cd {current_dir} && {script_path} >> {current_dir}/crawler.log 2>&1"
    
    print("🕐 크론 작업 설정 중...")
    print(f"📁 작업 디렉토리: {current_dir}")
    print(f"📄 실행 스크립트: {script_path}")
    print(f"⏰ 실행 주기: 매 30분마다")
    print(f"📝 로그 파일: {current_dir}/crawler.log")
    print()
    
    # 현재 크론탭 확인
    try:
        result = subprocess.run(['crontab', '-l'], capture_output=True, text=True)
        current_crontab = result.stdout if result.returncode == 0 else ""
    except:
        current_crontab = ""
    
    # 이미 등록된 작업이 있는지 확인
    if "run_crawler.sh" in current_crontab:
        print("⚠️  이미 등록된 크론 작업이 있습니다.")
        print("기존 작업을 제거하고 새로 등록하시겠습니까? (y/n): ", end="")
        choice = input().lower()
        if choice != 'y':
            print("❌ 작업이 취소되었습니다.")
            return
        
        # 기존 작업 제거
        lines = current_crontab.split('\n')
        new_crontab = '\n'.join([line for line in lines if "run_crawler.sh" not in line])
        current_crontab = new_crontab
    
    # 새 크론 작업 추가
    new_crontab = current_crontab.rstrip() + '\n' + cron_command + '\n'
    
    # 크론탭에 등록
    try:
        process = subprocess.Popen(['crontab', '-'], stdin=subprocess.PIPE, text=True)
        process.communicate(input=new_crontab)
        
        if process.returncode == 0:
            print("✅ 크론 작업이 성공적으로 등록되었습니다!")
            print()
            print("📋 등록된 크론 작업:")
            print(f"   {cron_command}")
            print()
            print("🔍 크론 작업 확인: crontab -l")
            print("🗑️  크론 작업 제거: crontab -e (편집기에서 해당 라인 삭제)")
            print("📄 로그 확인: tail -f crawler.log")
        else:
            print("❌ 크론 작업 등록에 실패했습니다.")
    except Exception as e:
        print(f"❌ 크론 작업 등록 중 오류 발생: {e}")

def show_manual_setup():
    """수동 설정 방법을 안내합니다."""
    current_dir = Path.cwd()
    script_path = current_dir / "run_crawler.sh"
    
    print("📖 수동 크론 작업 설정 방법:")
    print()
    print("1. 터미널에서 다음 명령어 실행:")
    print("   crontab -e")
    print()
    print("2. 편집기에서 다음 라인 추가:")
    print(f"   */30 * * * * cd {current_dir} && {script_path} >> {current_dir}/crawler.log 2>&1")
    print()
    print("3. 저장 후 종료 (vi 편집기의 경우: :wq)")
    print()
    print("📝 크론 표현식 설명:")
    print("   */30 * * * * = 매 30분마다 실행")
    print("   */10 * * * * = 매 10분마다 실행")
    print("   0 * * * *    = 매 시간 정각에 실행")
    print("   0 */2 * * *  = 2시간마다 실행")

if __name__ == "__main__":
    print("🤖 웹크롤링 자동화 설정")
    print("=" * 50)
    print()
    print("1. 자동 크론 작업 설정")
    print("2. 수동 설정 방법 안내")
    print("3. 종료")
    print()
    
    choice = input("선택하세요 (1-3): ").strip()
    
    if choice == "1":
        setup_cron_job()
    elif choice == "2":
        show_manual_setup()
    elif choice == "3":
        print("👋 프로그램을 종료합니다.")
    else:
        print("❌ 잘못된 선택입니다.")