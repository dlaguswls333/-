// Districts API - 행정구 데이터 관리
class DistrictsAPI {
    constructor() {
        this.baseUrl = '/tables';
    }

    // 모든 행정구 데이터 가져오기
    async getAllDistricts(country = null, city = null) {
        try {
            let url = `${this.baseUrl}/districts`;
            const params = new URLSearchParams();
            
            if (country) params.append('country', country);
            if (city) params.append('city', city);
            
            if (params.toString()) {
                url += `?${params.toString()}`;
            }
            
            const response = await fetch(url);
            return await response.json();
        } catch (error) {
            console.error('Error fetching districts:', error);
            return { data: [] };
        }
    }

    // 특정 행정구 정보 가져오기
    async getDistrict(districtId) {
        try {
            const response = await fetch(`${this.baseUrl}/districts/${districtId}`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching district:', error);
            return null;
        }
    }

    // 도시별 행정구 리스트 가져오기
    async getDistrictsByCity(country, city) {
        const result = await this.getAllDistricts(country, city);
        return result.data || [];
    }

    // 행정구 검색
    async searchDistricts(query, country = null) {
        try {
            let url = `${this.baseUrl}/districts`;
            const params = new URLSearchParams();
            
            params.append('search', query);
            if (country) params.append('country', country);
            
            url += `?${params.toString()}`;
            
            const response = await fetch(url);
            const result = await response.json();
            return result.data || [];
        } catch (error) {
            console.error('Error searching districts:', error);
            return [];
        }
    }

    // 행정구 추가 (관리자용)
    async addDistrict(districtData) {
        try {
            const response = await fetch(`${this.baseUrl}/districts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(districtData)
            });
            return await response.json();
        } catch (error) {
            console.error('Error adding district:', error);
            return null;
        }
    }

    // 행정구 정보 업데이트
    async updateDistrict(districtId, updateData) {
        try {
            const response = await fetch(`${this.baseUrl}/districts/${districtId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updateData)
            });
            return await response.json();
        } catch (error) {
            console.error('Error updating district:', error);
            return null;
        }
    }

    // 행정구 삭제
    async deleteDistrict(districtId) {
        try {
            const response = await fetch(`${this.baseUrl}/districts/${districtId}`, {
                method: 'DELETE'
            });
            return response.ok;
        } catch (error) {
            console.error('Error deleting district:', error);
            return false;
        }
    }
}

// 글로벌 인스턴스 생성
window.districtsAPI = new DistrictsAPI();

// 행정구 UI 헬퍼 함수
function populateDistrictsDropdown(country, city, dropdownElement, selectedDistrict = null) {
    if (!dropdownElement) return;
    
    // 기본 옵션 추가
    dropdownElement.innerHTML = '<option value="">행정구를 선택하세요</option>';
    
    // API에서 행정구 데이터 가져오기
    districtsAPI.getDistrictsByCity(country, city).then(districts => {
        if (districts && districts.length > 0) {
            districts.forEach(district => {
                const option = document.createElement('option');
                option.value = district.id;
                option.textContent = district.district_ko ? `${district.district} (${district.district_ko})` : district.district;
                if (selectedDistrict && district.id === selectedDistrict) {
                    option.selected = true;
                }
                dropdownElement.appendChild(option);
            });
            dropdownElement.disabled = false;
        } else {
            // API 데이터가 없으면 기본 데이터 사용
            const defaultDistricts = getDefaultDistricts(country, city);
            if (defaultDistricts.length > 0) {
                defaultDistricts.forEach(district => {
                    const option = document.createElement('option');
                    option.value = district;
                    option.textContent = district;
                    dropdownElement.appendChild(option);
                });
                dropdownElement.disabled = false;
            } else {
                dropdownElement.disabled = true;
            }
        }
    }).catch(error => {
        console.error('Error loading districts:', error);
        dropdownElement.disabled = true;
    });
}

// 기본 행정구 데이터 (API가 없을 경우 대비)
function getDefaultDistricts(country, city) {
    const defaults = {
        "South Korea": {
            "Seoul": ["Gangnam-gu", "Jongno-gu", "Jung-gu", "Yongsan-gu", "Gangdong-gu"],
            "Busan": ["Haeundae-gu", "Busanjin-gu", "Jung-gu", "Dong-gu"],
            "Incheon": ["Bupyeong-gu", "Yeonsu-gu", "Jung-gu", "Dong-gu"]
        },
        "Japan": {
            "Tokyo": ["Shinjuku", "Shibuya", "Minato", "Chiyoda", "Taito"],
            "Osaka": ["Kita", "Chuo", "Naniwa", "Tennoji"]
        }
    };
    
    return defaults[country] && defaults[country][city] ? defaults[country][city] : [];
}

// 행정구 정보 표시
function displayDistrictInfo(districtId) {
    if (!districtId) return;
    
    districtsAPI.getDistrict(districtId).then(district => {
        if (district) {
            const infoHtml = `
                <div class="district-info">
                    <h5>${district.district_ko || district.district}</h5>
                    <p><strong>도시:</strong> ${district.city}</p>
                    <p><strong>국가:</strong> ${district.country}</p>
                    ${district.population ? `<p><strong>인구:</strong> ${district.population.toLocaleString()}명</p>` : ''}
                    ${district.area ? `<p><strong>면적:</strong> ${district.area}km²</p>` : ''}
                    ${district.emergency_number ? `<p><strong>비상번호:</strong> ${district.emergency_number}</p>` : ''}
                </div>
            `;
            
            // districtInfo 요소가 있다면 업데이트
            const infoElement = document.getElementById('districtInfo');
            if (infoElement) {
                infoElement.innerHTML = infoHtml;
            }
            
            return district;
        }
        return null;
    }).catch(error => {
        console.error('Error loading district info:', error);
        return null;
    });
}

// 사용 예시:
// populateDistrictsDropdown('South Korea', 'Seoul', document.getElementById('districtSelect'));
// displayDistrictInfo('seoul-gangnam');