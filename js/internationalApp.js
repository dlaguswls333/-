// International Weather Application
// Remove ES6 import since we're making it global
// import { internationalRegions, countryCodes, internationalThresholds, emergencyContacts, getEmergencyContacts, getRainfallDisplay } from './internationalRegions.js';

class InternationalWeatherApp {
    constructor() {
        this.currentLocation = null;
        this.currentCountry = null;
        this.currentCity = null;
        this.currentDistrict = null;
        this.currentContinent = null;
        this.isMetric = true;
        this.language = 'en';
        this.weatherData = [];
        this.fieldReports = [];
        
        this.init();
    }

    async init() {
        await this.updateWeatherData();
        this.setupEventListeners();
        this.populateCountrySelect();
        this.loadFieldReports();
        this.updateGlobalSummary();
        
        // Auto-refresh every 5 minutes
        setInterval(() => {
            this.updateWeatherData();
            this.updateGlobalSummary();
        }, 300000);
    }

    setupEventListeners() {
        const countrySelect = document.getElementById('countrySelect');
        const citySelect = document.getElementById('citySelect');
        const districtSelect = document.getElementById('districtSelect');
        const languageSelect = document.getElementById('languageSelect');
        const reportCountry = document.getElementById('reportCountry');
        
        if (countrySelect) {
            countrySelect.addEventListener('change', (e) => {
                this.handleCountryChange(e.target.value);
            });
        }

        if (citySelect) {
            citySelect.addEventListener('change', (e) => {
                this.handleCityChange(e.target.value);
            });
        }

        if (districtSelect) {
            districtSelect.addEventListener('change', (e) => {
                this.handleDistrictChange(e.target.value);
            });
        }

        if (languageSelect) {
            languageSelect.addEventListener('change', (e) => {
                this.language = e.target.value;
                this.updateLanguage();
            });
        }

        // Metric/Imperial radio buttons
        const metricRadio = document.getElementById('metric');
        const imperialRadio = document.getElementById('imperial');
        
        if (metricRadio) {
            metricRadio.addEventListener('change', () => {
                this.isMetric = true;
                this.updateUnitDisplay();
            });
        }

        if (imperialRadio) {
            imperialRadio.addEventListener('change', () => {
                this.isMetric = false;
                this.updateUnitDisplay();
            });
        }

        if (reportCountry) {
            reportCountry.addEventListener('change', (e) => {
                this.populateReportCities(e.target.value);
            });
        }
    }

    populateCountrySelect() {
        const countrySelect = document.getElementById('countrySelect');
        const reportCountrySelect = document.getElementById('reportCountry');
        
        if (!countrySelect || !reportCountrySelect) return;
        
        // Clear existing options
        countrySelect.innerHTML = '<option value="">Select Country</option>';
        reportCountrySelect.innerHTML = '<option value="">Select Country</option>';

        // Add countries from each continent
        Object.keys(window.internationalRegions).forEach(continent => {
            const optgroup = document.createElement('optgroup');
            optgroup.label = continent;
            
            const continentData = window.internationalRegions[continent];
            if (continentData) {
                Object.keys(continentData).forEach(country => {
                    const option = document.createElement('option');
                    option.value = country;
                    option.textContent = country;
                    optgroup.appendChild(option);
                });
            }
            
            countrySelect.appendChild(optgroup.cloneNode(true));
            reportCountrySelect.appendChild(optgroup);
        });
    }

    handleCountryChange(country) {
        const citySelect = document.getElementById('citySelect');
        const districtSelect = document.getElementById('districtSelect');
        
        if (!citySelect || !districtSelect) return;
        
        if (!country) {
            citySelect.disabled = true;
            districtSelect.disabled = true;
            citySelect.innerHTML = '<option value="">Select City</option>';
            districtSelect.innerHTML = '<option value="">Select District/County</option>';
            this.currentCountry = null;
            this.currentCity = null;
            this.currentDistrict = null;
            this.currentContinent = null;
            this.clearWeatherDisplay();
            return;
        }

        this.currentCountry = country;
        this.currentContinent = this.findContinentForCountry(country);
        
        if (this.currentContinent) {
            this.populateCities(country);
            citySelect.disabled = false;
        } else {
            citySelect.disabled = true;
        }
        
        districtSelect.disabled = true;
    }

    populateCities(country) {
        const citySelect = document.getElementById('citySelect');
        if (!citySelect) return;
        
        citySelect.innerHTML = '<option value="">Select City</option>';

        // Find the continent containing this country
        let cities = [];
        if (this.currentContinent && window.internationalRegions[this.currentContinent]) {
            const continentData = window.internationalRegions[this.currentContinent];
            if (continentData[country]) {
                const countryData = continentData[country];
                if (Array.isArray(countryData)) {
                    cities = countryData;
                } else {
                    cities = Object.keys(countryData);
                }
            }
        }

        cities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            citySelect.appendChild(option);
        });
    }

    populateReportCities(country) {
        const reportCitySelect = document.getElementById('reportCity');
        if (!reportCitySelect) return;
        
        reportCitySelect.innerHTML = '<option value="">Select City</option>';

        if (!country) return;

        // Find the continent containing this country
        let cities = [];
        Object.keys(window.internationalRegions).forEach(continent => {
            if (window.internationalRegions[continent][country]) {
                cities = window.internationalRegions[continent][country];
            }
        });

        cities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            reportCitySelect.appendChild(option);
        });
    }

    handleCityChange(city) {
        const districtSelect = document.getElementById('districtSelect');
        
        if (!city) {
            this.currentCity = null;
            this.currentDistrict = null;
            this.currentLocation = null;
            if (districtSelect) {
                districtSelect.disabled = true;
                districtSelect.innerHTML = '<option value="">Select District/County</option>';
            }
            this.clearWeatherDisplay();
            return;
        }

        this.currentCity = city;
        this.populateDistricts(city);
        
        if (districtSelect) {
            districtSelect.disabled = false;
        }
    }

    handleDistrictChange(district) {
        if (district) {
            this.currentDistrict = district;
            this.currentLocation = `${this.currentCity}, ${district}, ${this.currentCountry}`;
        } else {
            this.currentDistrict = null;
            this.currentLocation = `${this.currentCity}, ${this.currentCountry}`;
        }
        this.displayWeatherData();
        this.updateLocationStatus();
        this.checkEmergencyAlert();
    }

    async updateWeatherData() {
        try {
            // Simulate API call - in real implementation, this would call weather APIs
            const response = await fetch('tables/weather_data');
            const result = await response.json();
            this.weatherData = result.data || [];
        } catch (error) {
            console.error('Error updating weather data:', error);
            // Use fallback data
            this.weatherData = this.getFallbackWeatherData();
        }
    }

    getFallbackWeatherData() {
        return [
            {
                location: "Tokyo, Japan",
                country: "Japan",
                city: "Tokyo",
                temperature: 25,
                status: "Cloudy",
                humidity: 75,
                wind_speed: 3.2,
                current_rainfall: 15.5,
                hourly_rainfall: 12.3,
                total_rainfall: 45.2,
                forecast_1h: 8.5,
                forecast_3h: 22.1,
                danger_level: "caution",
                created_at: Date.now()
            },
            {
                location: "New York, United States",
                country: "United States",
                city: "New York",
                temperature: 22,
                status: "Heavy Rain",
                humidity: 85,
                wind_speed: 5.1,
                current_rainfall: 35.8,
                hourly_rainfall: 32.1,
                total_rainfall: 78.5,
                forecast_1h: 28.3,
                forecast_3h: 45.7,
                danger_level: "danger",
                created_at: Date.now()
            },
            {
                location: "London, United Kingdom",
                country: "United Kingdom",
                city: "London",
                temperature: 18,
                status: "Light Rain",
                humidity: 80,
                wind_speed: 4.2,
                current_rainfall: 8.3,
                hourly_rainfall: 7.1,
                total_rainfall: 23.4,
                forecast_1h: 5.2,
                forecast_3h: 12.8,
                danger_level: "safe",
                created_at: Date.now()
            }
        ];
    }

    displayWeatherData() {
        if (!this.currentLocation) return;

        const weather = this.weatherData.find(w => 
            w.country === this.currentCountry && w.city === this.currentCity
        );

        if (!weather) {
            // Create mock data for new location
            this.createMockWeatherData();
            return;
        }

        this.updateWeatherDisplay(weather);
    }

    createMockWeatherData() {
        const mockWeather = {
            location: this.currentLocation,
            country: this.currentCountry,
            city: this.currentCity,
            temperature: Math.floor(Math.random() * 20) + 15,
            status: ["Sunny", "Cloudy", "Rainy", "Heavy Rain"][Math.floor(Math.random() * 4)],
            humidity: Math.floor(Math.random() * 40) + 50,
            wind_speed: (Math.random() * 8 + 1).toFixed(1),
            current_rainfall: Math.floor(Math.random() * 50),
            hourly_rainfall: Math.floor(Math.random() * 45),
            total_rainfall: Math.floor(Math.random() * 100),
            forecast_1h: Math.floor(Math.random() * 30),
            forecast_3h: Math.floor(Math.random() * 60),
            danger_level: ["safe", "caution", "danger"][Math.floor(Math.random() * 3)],
            created_at: Date.now()
        };

        this.updateWeatherDisplay(mockWeather);
    }

    updateWeatherDisplay(weather) {
        // Check if elements exist before updating
        const currentLocation = document.getElementById('currentLocation');
        const currentTemp = document.getElementById('currentTemp');
        const currentStatus = document.getElementById('currentStatus');
        const currentHumidity = document.getElementById('currentHumidity');
        const currentWindSpeed = document.getElementById('currentWindSpeed');
        const weatherIcon = document.getElementById('weatherIcon');
        
        if (currentLocation) currentLocation.textContent = this.currentLocation;
        if (currentTemp) currentTemp.textContent = `${weather.temperature}°C`;
        if (currentStatus) currentStatus.textContent = weather.status;
        if (currentHumidity) currentHumidity.textContent = `${weather.humidity}%`;
        if (currentWindSpeed) currentWindSpeed.textContent = `${weather.wind_speed}m/s`;
        if (weatherIcon) weatherIcon.innerHTML = this.getWeatherIcon(weather.status);

        // Update rainfall data
        const currentRainfall = document.getElementById('currentRainfall');
        const hourlyRainfall = document.getElementById('hourlyRainfall');
        const totalRainfall = document.getElementById('totalRainfall');
        const forecast1h = document.getElementById('forecast1h');
        const forecast3h = document.getElementById('forecast3h');
        
        if (currentRainfall) {
            const rainfallDisplay = window.getRainfallDisplay(weather.current_rainfall, this.currentCountry);
            currentRainfall.textContent = this.isMetric ? `${rainfallDisplay.value}mm` : `${rainfallDisplay.value}"`;
        }
        
        if (hourlyRainfall) {
            const hourlyDisplay = window.getRainfallDisplay(weather.hourly_rainfall, this.currentCountry);
            hourlyRainfall.textContent = this.isMetric ? `${hourlyDisplay.value}mm` : `${hourlyDisplay.value}"`;
        }
        
        if (totalRainfall) {
            const totalDisplay = window.getRainfallDisplay(weather.total_rainfall, this.currentCountry);
            totalRainfall.textContent = this.isMetric ? `${totalDisplay.value}mm` : `${totalDisplay.value}"`;
        }

        if (forecast1h) {
            const forecast1hDisplay = window.getRainfallDisplay(weather.forecast_1h, this.currentCountry);
            forecast1h.textContent = this.isMetric ? `${forecast1hDisplay.value}mm` : `${forecast1hDisplay.value}"`;
        }
        
        if (forecast3h) {
            const forecast3hDisplay = window.getRainfallDisplay(weather.forecast_3h, this.currentCountry);
            forecast3h.textContent = this.isMetric ? `${forecast3hDisplay.value}mm` : `${forecast3hDisplay.value}"`;
        }

        // Update danger level display
        this.updateDangerLevel(weather.danger_level);

        // Show/hide heavy rain warning
        const warningElement = document.getElementById('heavyRainWarning');
        if (warningElement) {
            if (weather.hourly_rainfall >= window.internationalThresholds.very_heavy_rain) {
                warningElement.classList.remove('d-none');
            } else {
                warningElement.classList.add('d-none');
            }
        }
    }

    updateDangerLevel(level) {
        const statusElement = document.getElementById('locationStatus');
        if (!statusElement) return; // Exit if element doesn't exist
        
        statusElement.className = `text-center p-2 rounded status-${level}`;
        
        const levelText = {
            'safe': 'Safe - Normal conditions',
            'caution': 'Caution - Monitor conditions',
            'danger': 'Danger - Take precautions'
        };
        
        statusElement.innerHTML = `<small>${levelText[level]}</small>`;
    }

    updateUnitDisplay() {
        if (this.currentLocation) {
            this.displayWeatherData();
        }
    }

    updateLanguage() {
        // Update all text content based on selected language
        // This is a simplified version - in a full implementation,
        // you would have comprehensive translation dictionaries
        console.log(`Language changed to: ${this.language}`);
    }

    getWeatherIcon(condition) {
        const icons = {
            'Sunny': '<i class="fas fa-sun" style="color: #f39c12;"></i>',
            'Cloudy': '<i class="fas fa-cloud" style="color: #95a5a6;"></i>',
            'Rainy': '<i class="fas fa-cloud-rain" style="color: #3498db;"></i>',
            'Heavy Rain': '<i class="fas fa-cloud-showers-heavy" style="color: #2980b9;"></i>',
            'Storm': '<i class="fas fa-bolt" style="color: #e74c3c;"></i>'
        };
        return icons[condition] || '<i class="fas fa-question-circle"></i>';
    }

    updateLocationStatus() {
        const statusElement = document.getElementById('locationStatus');
        if (!statusElement) return;
        
        if (this.currentLocation) {
            statusElement.className = 'text-center p-2 rounded bg-success text-white';
            statusElement.innerHTML = `
                <i class="fas fa-map-marker-alt"></i>
                <strong>${this.currentLocation}</strong>
                <br>
                <small>Emergency: ${window.getEmergencyContact(this.currentCountry)}</small>
            `;
        } else {
            statusElement.className = 'text-center p-2 rounded';
            statusElement.innerHTML = '<small>Please select a location</small>';
        }
    }

    populateDistricts(city) {
        const districtSelect = document.getElementById('districtSelect');
        if (!districtSelect) return;
        
        districtSelect.innerHTML = '<option value="">Select District/County</option>';

        if (this.currentContinent && this.currentCountry) {
            const districts = window.getDistricts(this.currentContinent, this.currentCountry, city);
            
            if (districts && districts.length > 0) {
                districts.forEach(district => {
                    const option = document.createElement('option');
                    option.value = district;
                    option.textContent = district;
                    districtSelect.appendChild(option);
                });
                districtSelect.disabled = false;
            } else {
                districtSelect.disabled = true;
                // If no districts available, set current location to city level
                this.currentLocation = `${this.currentCity}, ${this.currentCountry}`;
                this.displayWeatherData();
                this.updateLocationStatus();
                this.checkEmergencyAlert();
            }
        }
    }

    findContinentForCountry(country) {
        for (const continent of Object.keys(window.internationalRegions)) {
            if (window.internationalRegions[continent][country]) {
                return continent;
            }
        }
        return null;
    }

    clearWeatherDisplay() {
        const currentLocation = document.getElementById('currentLocation');
        const currentTemp = document.getElementById('currentTemp');
        const currentStatus = document.getElementById('currentStatus');
        const currentHumidity = document.getElementById('currentHumidity');
        const currentWindSpeed = document.getElementById('currentWindSpeed');
        const currentRainfall = document.getElementById('currentRainfall');
        const hourlyRainfall = document.getElementById('hourlyRainfall');
        const totalRainfall = document.getElementById('totalRainfall');
        const forecast1h = document.getElementById('forecast1h');
        const forecast3h = document.getElementById('forecast3h');
        const weatherIcon = document.getElementById('weatherIcon');
        const locationStatus = document.getElementById('locationStatus');
        const heavyRainWarning = document.getElementById('heavyRainWarning');
        
        if (currentLocation) currentLocation.textContent = 'Please select a location';
        if (currentTemp) currentTemp.textContent = '--°C';
        if (currentStatus) currentStatus.textContent = '--';
        if (currentHumidity) currentHumidity.textContent = '--%';
        if (currentWindSpeed) currentWindSpeed.textContent = '--m/s';
        if (currentRainfall) currentRainfall.textContent = '0.0mm';
        if (hourlyRainfall) hourlyRainfall.textContent = '0.0mm';
        if (totalRainfall) totalRainfall.textContent = '0.0mm';
        if (forecast1h) forecast1h.textContent = '0.0mm';
        if (forecast3h) forecast3h.textContent = '0.0mm';
        if (weatherIcon) weatherIcon.innerHTML = '<i class="fas fa-question-circle"></i>';
        if (locationStatus) {
            locationStatus.innerHTML = '<small>Please select a location</small>';
            locationStatus.className = 'text-center p-2 rounded';
        }
        if (heavyRainWarning) heavyRainWarning.classList.add('d-none');
    }

    checkEmergencyAlert() {
        if (!this.currentLocation) return;

        const weather = this.weatherData.find(w => 
            w.country === this.currentCountry && w.city === this.currentCity
        );

        if (weather && weather.hourly_rainfall >= window.internationalThresholds.emergency_evacuation) {
            this.showEmergencyAlert(weather);
        }
    }

    showEmergencyAlert(weather) {
        const emergencyContacts = window.getEmergencyContacts(this.currentCountry);
        const emergencyNumbers = Object.values(emergencyContacts).join(', ');
        
        document.getElementById('emergencyRainfall').textContent = weather.hourly_rainfall;
        document.getElementById('dangerLevel').textContent = weather.danger_level.toUpperCase();
        document.getElementById('emergencyContactInfo').textContent = emergencyNumbers;
        
        // Show emergency modal
        const emergencyModal = new bootstrap.Modal(document.getElementById('emergencyModal'));
        emergencyModal.show();

        // Show emergency alert banner
        document.getElementById('emergencyAlert').classList.remove('d-none');
    }

    updateGlobalSummary() {
        const safeCount = this.weatherData.filter(w => w.danger_level === 'safe').length;
        const cautionCount = this.weatherData.filter(w => w.danger_level === 'caution').length;
        const dangerCount = this.weatherData.filter(w => w.danger_level === 'danger').length;

        const lowRiskElement = document.getElementById('lowRiskCount');
        const mediumRiskElement = document.getElementById('mediumRiskCount');
        const highRiskElement = document.getElementById('highRiskCount');
        const globalStatus = document.getElementById('globalStatus');
        
        if (lowRiskElement) lowRiskElement.textContent = safeCount;
        if (mediumRiskElement) mediumRiskElement.textContent = cautionCount;
        if (highRiskElement) highRiskElement.textContent = dangerCount;

        // Update global status
        if (globalStatus) {
            const totalCities = this.weatherData.length;
            if (totalCities === 0) {
                globalStatus.innerHTML = '<small>No data available</small>';
            } else {
                globalStatus.innerHTML = `
                    <small>Monitoring ${totalCities} cities worldwide</small><br>
                    <small>${dangerCount} danger, ${cautionCount} caution, ${safeCount} safe</small>
                `;
            }
        }
    }

    async loadFieldReports() {
        try {
            const response = await fetch('tables/field_reports');
            const result = await response.json();
            this.fieldReports = result.data || [];
            this.displayFieldReports();
        } catch (error) {
            console.error('Error loading field reports:', error);
            this.fieldReports = this.getFallbackFieldReports();
            this.displayFieldReports();
        }
    }

    getFallbackFieldReports() {
        return [
            {
                country: "Japan",
                city: "Tokyo",
                location: "Shibuya Crossing",
                status: "Flooding",
                description: "Heavy flooding observed at main intersection",
                created_at: Date.now() - 3600000,
                has_photo: true
            },
            {
                country: "United States",
                city: "New York",
                location: "Times Square",
                status: "Road Collapse",
                description: "Road damage due to heavy rainfall",
                created_at: Date.now() - 7200000,
                has_photo: false
            }
        ];
    }

    displayFieldReports() {
        const container = document.getElementById('fieldReports');
        
        if (!container) return; // Exit if element doesn't exist
        
        if (this.fieldReports.length === 0) {
            container.innerHTML = '<div class="text-center text-muted py-4">No reports available</div>';
            return;
        }

        container.innerHTML = this.fieldReports.slice(0, 5).map(report => {
            const timeAgo = this.getTimeAgo(report.created_at);
            return `
                <div class="report-item">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h6 class="mb-0">${report.location}, ${report.city}, ${report.country}</h6>
                        <span class="badge bg-${report.status === 'Flooding' ? 'danger' : 'warning'}">${report.status}</span>
                    </div>
                    <p class="mb-2">${report.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">
                            <i class="fas fa-clock"></i> ${timeAgo}
                        </small>
                        ${report.has_photo ? '<i class="fas fa-camera text-primary"></i>' : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    getTimeAgo(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        
        if (hours > 0) {
            return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        } else if (minutes > 0) {
            return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        } else {
            return 'Just now';
        }
    }

    async submitReport() {
        const country = document.getElementById('reportCountry').value;
        const city = document.getElementById('reportCity').value;
        const location = document.getElementById('reportLocation').value;
        const status = document.getElementById('reportStatus').value;
        const description = document.getElementById('reportDescription').value;
        const photo = document.getElementById('reportPhoto').files[0];

        if (!country || !city || !location || !status) {
            alert('Please fill in all required fields');
            return;
        }

        const reportData = {
            country,
            city,
            location,
            status,
            description,
            created_at: Date.now(),
            has_photo: !!photo
        };

        try {
            const response = await fetch('tables/field_reports', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(reportData)
            });

            if (response.ok) {
                alert('Report submitted successfully!');
                bootstrap.Modal.getInstance(document.getElementById('reportModal')).hide();
                document.getElementById('reportForm').reset();
                this.loadFieldReports();
            } else {
                alert('Error submitting report');
            }
        } catch (error) {
            console.error('Error submitting report:', error);
            alert('Error submitting report');
        }
    }

    callEmergency() {
        const emergencyContacts = window.getEmergencyContacts(this.currentCountry);
        const emergencyNumber = emergencyContacts.police || emergencyContacts.DEFAULT?.police || '112';
        
        if (confirm(`Call emergency services: ${emergencyNumber}?`)) {
            window.open(`tel:${emergencyNumber}`);
        }
    }

    showReportModal() {
        const reportModal = new bootstrap.Modal(document.getElementById('reportModal'));
        reportModal.show();
    }
}

// Global functions
window.callEmergency = function() {
    if (window.weatherApp) {
        window.weatherApp.callEmergency();
    }
};

window.showReportModal = function() {
    if (window.weatherApp) {
        window.weatherApp.showReportModal();
    }
};

window.submitReport = function() {
    if (window.weatherApp) {
        window.weatherApp.submitReport();
    }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.weatherApp = new InternationalWeatherApp();
});