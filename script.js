
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
// Search city or current weather
const searchForm = document.getElementById('searchForm');
const locationInput = document.getElementById('locationInput');
const searchBtn = document.getElementById('searchBtn');
const cityName = document.getElementById('cityName');
// Current weather
const condition = document.querySelector('[data-field="condition"]');
const temperature = document.querySelector('[data-field="temperature"]');
const highTemp = document.querySelector('[data-field="high"]');
const lowTemp = document.querySelector('[data-field="low"]');
const humidity = document.querySelector('[data-field="humidity"]');
const wind = document.querySelector('[data-field="wind"]');
const uvIndex = document.querySelector('[data-field="uv"]');
const pressure = document.querySelector('[data-field="pressure"]');

const currentIcon = document.querySelector('[data-field="current-icon"]');
// Hourly Weather Forecast
const hourlyList = document.querySelector('.hourly-list');
// 7-days forecast
const forecastList = document.getElementById('forecastList');
// Precipitation chart
const precipChart = document.getElementById('precipChart');
const precipTotal = document.querySelector('[data-field="precip-total"]');
const precipProbability = document.querySelector('[data-field="precip-probability"]');
const precipIntensity = document.querySelector('[data-field="precip-intensity"]');
// AIR QUALITY CARD
const aqiGauge = document.getElementById('aqiGauge');
const aqiProgress = document.getElementById('aqiProgress');
const aqiValue = document.querySelector('[data-field="aqi-value"]');
const aqiStatus = document.querySelector('[data-field="aqi-status"]');
const aqiDescription = document.querySelector('[data-field="aqi-description"]');

// Weather conditions
const weatherConditions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    95: "Thunderstorm",
    96: "Thunderstorm with hail",
    99: "Thunderstorm with heavy hail"
};

//-------------------------
// snow fall animation
//-------------------------
let snowEffect = null;
function startSnowfall() {
    if (snowEffect) return;
    snowEffect = window.FluriFallingSnow.createFallingSnow({
        amount: 1,
        style: "mixed",
        wind: 0.2
    });
}
function stopSnowfall() {
    if (!snowEffect) return;
    snowEffect.destroy();
    snowEffect = null;
}


//-------------------
// rain effect
//-------------------
const rainCanvas = document.getElementById("rainEffect");
const rainCtx = rainCanvas.getContext("2d");

let rainDrops = [];
let rainAnimationId = null;
let rainIntensity = 1;

function resizeRainCanvas() {
    const dpr = window.devicePixelRatio || 1;
    rainCanvas.width = window.innerWidth * dpr;
    rainCanvas.height = window.innerHeight * dpr;
    rainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeRainCanvas);
resizeRainCanvas();
function startRain(intensity) {
    const settings = {
        light: 100,
        moderate: 220,
        heavy: 400
    };
    rainIntensity = settings[intensity] || 100;
    rainCanvas.classList.add("active");
    rainDrops = Array.from({ length: rainIntensity }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        length: Math.random() * 15 + 10,
        speed: Math.random() * 8 + 8
    }));
    if (!rainAnimationId) {
        animateRain();
    }
}
function animateRain() {
    rainCtx.clearRect(
        0, 0,
        window.innerWidth,
        window.innerHeight
    );
    const isLightTheme =
    document.documentElement.dataset.theme === "light";
    rainCtx.strokeStyle = isLightTheme ? "rgba(55, 80, 115, 0.65)" : "rgba(190, 215, 255, 0.70)";
    rainCtx.lineWidth = isLightTheme ? 1.3 : 1.1;
    rainDrops.forEach(drop => {
        rainCtx.beginPath();
        rainCtx.moveTo(drop.x, drop.y);
        rainCtx.lineTo(drop.x - 3, drop.y + drop.length);
        rainCtx.stroke();
        drop.y += drop.speed;
        drop.x -= 1.5;
        if (drop.y > window.innerHeight) {
            drop.y = -drop.length;
            drop.x = Math.random() * window.innerWidth;
        }
        if (drop.x < 0) {
            drop.x = window.innerWidth;
        }
    });
    rainAnimationId = requestAnimationFrame(animateRain);
}
function stopRain() {
    rainCanvas.classList.remove("active");
    if (rainAnimationId) {
        cancelAnimationFrame(rainAnimationId);
        rainAnimationId = null;
    }
    rainCtx.clearRect(
        0, 0,
        window.innerWidth,
        window.innerHeight
    );
}

// thunderstorm lighting effects

let lightningTimer = null;
function triggerLightning() {
    const lightning = document.getElementById("lightningEffect");
    lightning.classList.remove("flash");
    // Restart animation
    void lightning.offsetWidth;
    lightning.classList.add("flash");
}
function startLightning() {
    if (lightningTimer) return;
    function scheduleFlash() {
        const delay = Math.random() * 1800 + 1200;
        lightningTimer = setTimeout(() => {
            triggerLightning();
            lightningTimer = null;
            scheduleFlash();
        }, delay);
    }
    scheduleFlash();
}
function stopLightning() {
    clearTimeout(lightningTimer);
    lightningTimer = null;
    document.getElementById("lightningEffect")
        .classList.remove("flash");
}

//------------------------------
// weather Effect animation function start 
//------------------------------
function updateWeatherEffect(weatherCode) {
    const snowCodes = [71, 73, 75, 77, 85, 86];
    const thunderCodes = [95, 96, 99];
    const rainCodes = [
        51, 53, 55, 56, 57,
        61, 63, 65, 66, 67,
        80, 81, 82
    ];
    stopSnowfall();
    stopRain();
    stopLightning();
    if (thunderCodes.includes(weatherCode)) {
        startRain("heavy");
        startLightning();
    }
    else if (snowCodes.includes(weatherCode)) {
        startSnowfall();
    }
    else if (rainCodes.includes(weatherCode)) {
        if ([51, 53, 56, 61, 66, 80].includes(weatherCode)) {
            startRain("light");
        }
        else if ([55, 57, 63, 67, 81].includes(weatherCode)) {
            startRain("moderate");
        }
        else {
            startRain("heavy");
        }
    }
}


//------------------------------
// Detect User Location
//------------------------------

document.addEventListener('DOMContentLoaded', () => {
    detectUserLocation();
});

function detectUserLocation() {
    if (!navigator.geolocation) {
        console.error("Geolocation is not supported by this browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {

        const longitude = position.coords.longitude;
        const latitude = position.coords.latitude;
        // Reverse geocoding: coordinates to city and country
        try {

            const reverseGeoURL = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;

            const reverseResponse = await fetch(reverseGeoURL);

            if (!reverseResponse.ok) {
                throw new Error("Reverse geocoding request failed");
            }
            const locationData = await reverseResponse.json();
            const detectedCity =
                locationData.city ||
                locationData.locality ||
                locationData.principalSubdivision ||
                "Your Location";
            const detectedCountry = locationData.countryName || "";
            // Send detected location to reusable function
            await loadWeather({
                latitude: latitude,
                longitude: longitude,
                name: detectedCity,
                country: detectedCountry
            });

        } catch (error) {

            console.error("Reverse Geocoding Error:", error);
            // Still load weather if city name cannot be detected
            await loadWeather({
                latitude: latitude,
                longitude: longitude,
                name: "Your Location",
                country: ""
            });
        }

    },

    (error) => {
        console.log("Location detect failed:", error.message);
    },

    {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    });

}

// Weather condition function
function getWeatherCondition(code) {
    return weatherConditions[code] || "Unknown condition";
}


// =========================================
// REUSABLE WEATHER FUNCTION
// =========================================

async function loadWeather(location) {

    try {

        // City name and country name
        const displayLocation = [
            location.name,
            location.country
        ].filter(Boolean).join(', ');


        //--------------------------
        // Weather Map
        //--------------------------

        initializeWeatherMap(
            location.latitude,
            location.longitude,
            displayLocation
        );

        await loadPrecipitationLayer(
            location.latitude,
            location.longitude
        );


        //--------------------------
        // Weather API URLs
        //--------------------------

        const apiURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,uv_index,surface_pressure,cloud_cover,wind_gusts_10m&hourly=temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,is_day,dew_point_2m,visibility&past_hours=24&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max,sunrise,sunset&timezone=auto`;

        // AQI API URL
        const aqiURL =
            `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${location.latitude}&longitude=${location.longitude}&current=us_aqi&timezone=auto`;


        //--------------------------
        // Fetch Weather Data
        //--------------------------

        const weatherResponse = await fetch(apiURL);

        if (!weatherResponse.ok) {
            throw new Error('Weather request failed');
        }

        const data = await weatherResponse.json();

        //--------------------------
        // Moon Phase
        //--------------------------
        updateMoonPhase();

        //------------
        // weather effect
        //------------
        updateWeatherEffect(data.current.weather_code);

        //--------------------------
        // Update Dashboard
        //--------------------------


        cityName.textContent = displayLocation || "Your Location";

        condition.textContent =
            getWeatherCondition(data.current.weather_code);

        currentIcon.alt =
            getWeatherCondition(data.current.weather_code);

        temperature.textContent =
            `${Math.round(data.current.temperature_2m)}°`;

        highTemp.textContent =
            `${Math.round(data.daily.temperature_2m_max[0])}°`;

        lowTemp.textContent =
            `${Math.round(data.daily.temperature_2m_min[0])}°`;

        humidity.textContent =
            `${data.current.relative_humidity_2m}%`;

        wind.textContent =
            `${data.current.wind_speed_10m} km/h`;

        uvIndex.textContent =
            data.current.uv_index ?? 'N/A';

        pressure.textContent =
            data.current.surface_pressure != null
                ? `${Math.round(data.current.surface_pressure)} hPa`
                : 'N/A';

        currentIcon.src = getWeatherIcon(
            data.current.weather_code,
            data.current.is_day
        );


        // =========================================
        // HOURLY WEATHER FORECAST
        // =========================================

        const currentTime = new Date(data.current.time);

        currentTime.setMinutes(0, 0, 0);
        currentTime.setHours(currentTime.getHours() + 1);

        // Find the index of that hour
        const startIndex = data.hourly.time.findIndex(time => {
            return new Date(time).getTime() === currentTime.getTime();
        });

        hourlyList.innerHTML = '';

        for (let i = startIndex; i < startIndex + 6; i++) {

            const li = document.createElement('li');
            li.classList.add('hour');

            const time = data.hourly.time[i];
            const temp = data.hourly.temperature_2m[i];
            const windSpeed = data.hourly.wind_speed_10m[i];

            const formattedTime = new Date(time).toLocaleTimeString('en-IN', {
                hour: 'numeric',
                hour12: true
            });

            li.innerHTML = `
                <span class="hour-time">${formattedTime}</span>

                <img class="hour-icon"
                    src="${getWeatherIcon(data.hourly.weather_code[i], data.hourly.is_day[i])}"
                    alt="Weather icon">

                <span class="hour-temp">${Math.round(temp)}°</span>

                <span class="hour-wind">
                    ${Math.round(windSpeed)} km/h
                </span>
            `;

            hourlyList.appendChild(li);
        }


        // =========================================
        // 7-DAYS FORECAST
        // =========================================

        forecastList.innerHTML = '';

        // Fetch daily weather data
        const daily = data.daily;

        // Create and show 7 days forecast list
        for (let i = 0; i < 7; i++) {

            const li = document.createElement('li');
            li.classList.add('forecast-day');

            const date = daily.time[i];
            const weatherCode = daily.weather_code[i];
            const minTemp = daily.temperature_2m_min[i];
            const maxTemp = daily.temperature_2m_max[i];
            const windSpeed = daily.wind_speed_10m_max[i];

            const [year, month, day] = date.split('-').map(Number);

            const forecastDate = new Date(year, month - 1, day);

            // Format day and date
            const dayName = forecastDate.toLocaleDateString('en-IN', {
                weekday: 'short'
            });

            const formattedDate = forecastDate.toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short'
            });

            const icon = getWeatherIcon(weatherCode, 1);

            // Create forecast list
            li.innerHTML = `
                <span class="day-name">${dayName}</span>

                <span class="day-date">${formattedDate}</span>

                <img class="day-icon"
                    src="${icon}"
                    alt="${getWeatherCondition(weatherCode)}">

                <span class="temp-high">${Math.round(maxTemp)}°</span>

                <span class="temp-low">${Math.round(minTemp)}°</span>

                <span class="day-wind">${Math.round(windSpeed)} km/h</span>
            `;

            forecastList.appendChild(li);
        }


        // =========================================
        // PRECIPITATION
        // =========================================

        // Get hourly data
        const hourlyTimes = data.hourly.time;
        const hourlyprecipitation = data.hourly.precipitation;

        // Find current hour's index
        const currentHour = `${data.current.time.slice(0, 13)}:00`;

        const currentIndex = hourlyTimes.findIndex(
            time => time === currentHour
        );

        // Validate hourly data
        if (currentIndex === -1) {
            throw new Error("Current hour not found in hourly data");
        }

        if (currentIndex < 24) {
            throw new Error("Not enough hourly data for the last 24 hours");
        }

        // Extract last 24 hours
        const startIndex2 = currentIndex - 24;

        const last24Hours = hourlyprecipitation.slice(
            startIndex2,
            currentIndex
        );

        const last24Times = hourlyTimes.slice(
            startIndex2,
            currentIndex
        );

        // Calculate rainfall statistics
        const totalRainfall = last24Hours.reduce((sum, value) => sum + value, 0);

        const maxIntensity = Math.max(...last24Hours);

        // Update precipitation statistics
        precipTotal.textContent = `${totalRainfall.toFixed(1)} mm`;

        precipIntensity.textContent =
            `${maxIntensity.toFixed(1)} mm/h`;

        // Calculate next 24-hour precipitation probability
        const next24Probabilities =
            data.hourly.precipitation_probability.slice(
                currentIndex,
                currentIndex + 24
            );

        const maxProbability = Math.max(...next24Probabilities);

        precipProbability.textContent = `${maxProbability}%`;


        // =========================================
        // CANVAS SETUP
        // =========================================

        const ctx = precipChart.getContext('2d');

        function resizePrecipChart() {

            const rect = precipChart.getBoundingClientRect();

            const dpr = window.devicePixelRatio || 1;

            precipChart.width = Math.round(rect.width * dpr);
            precipChart.height = Math.round(rect.height * dpr);

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resizePrecipChart();

        // Get canvas dimensions in CSS pixels
        const chartWidth = precipChart.clientWidth;
        const chartHeight = precipChart.clientHeight;

        // Chart padding
        const padding = {
            top: 10,
            right: 20,
            bottom: 22,
            left: 30
        };

        // Calculate graph dimensions
        const graphWidth = chartWidth - padding.left - padding.right;
        const graphHeight = chartHeight - padding.top - padding.bottom;

        // Clear canvas
        ctx.clearRect(0, 0, chartWidth, chartHeight);

        // Chart colors
        const styles = getComputedStyle(document.documentElement);

        const accentColor =
            styles.getPropertyValue('--accent').trim() || '#239bd6';

        const gridColor =
            styles.getPropertyValue('--border-color').trim() || '#d1d5db';

        const textColor =
            styles.getPropertyValue('--text-secondary').trim() || '#7890a5';


        // Y-axis scale
        const maxRainfall = Math.max(
            1,
            Math.ceil(Math.max(...last24Hours))
        );


        // Draw grid lines and Y-axis labels
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = 1;
        ctx.font = "10px sans-serif";
        ctx.fillStyle = textColor;
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        for (let i = 0; i <= 4; i++) {

            const y = padding.top + (graphHeight / 4) * i;

            // Draw horizontal grid line
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(chartWidth - padding.right, y);
            ctx.stroke();

            // Calculate rainfall label
            const value = maxRainfall - (maxRainfall / 4) * i;

            // Draw Y-axis label
            ctx.fillText(value.toFixed(1), padding.left - 6, y);
        }


        // Draw precipitation bars
        const barSlotWidth = graphWidth / last24Hours.length;

        // Bar width with spacing
        const barWidth = barSlotWidth * 0.55;

        ctx.fillStyle = accentColor;

        last24Hours.forEach((rainfall, index) => {

            // Calculate X position
            const x = padding.left +
                (index * barSlotWidth) +
                (barSlotWidth - barWidth) / 2;

            // Calculate bar height
            const barHeight = (rainfall / maxRainfall) * graphHeight;

            // Calculate Y position
            const y = padding.top + graphHeight - barHeight;

            if (rainfall > 0) {

                // Rounded top corners
                const radius = Math.min(5, barWidth / 2, barHeight / 2);

                ctx.beginPath();

                ctx.roundRect(
                    x,
                    y,
                    barWidth,
                    barHeight,
                    [radius, radius, 0, 0]
                );

                ctx.fill();
            }
        });


        // Draw X-axis time labels
        ctx.fillStyle = textColor;
        ctx.font = "9px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";

        last24Hours.forEach((rainfall, index) => {

            // Display one label after every 4 hours
            if (index % 4 === 0) {

                const x = padding.left +
                    (index * barSlotWidth) +
                    (barSlotWidth / 2);

                const time = last24Times[index].slice(11, 16);

                ctx.fillText(time, x, chartHeight - 14);
            }
        });


        // =========================================
        // AQI
        // =========================================

        try {

            const aqiResponse = await fetch(aqiURL);

            if (!aqiResponse.ok) {
                throw new Error("Air quality request failed");
            }

            const aqiData = await aqiResponse.json();

            const aqi = aqiData.current.us_aqi;

            // Display AQI value
            aqiValue.textContent = Math.round(aqi);

            let status;
            let description;
            let color;

            if (aqi <= 50) {

                status = "Good";
                description = "Air quality is satisfactory and poses little or no risk.";
                color = "#48c774";

            } else if (aqi <= 100) {

                status = "Moderate";
                description = "Air quality is acceptable, but some pollutants may affect sensitive people.";
                color = "#f0c541";

            } else if (aqi <= 150) {

                status = "Unhealthy for Sensitive Groups";
                description = "Sensitive individuals may experience health effects.";
                color = "#f39c42";

            } else if (aqi <= 200) {

                status = "Unhealthy";
                description = "Everyone may begin to experience health effects.";
                color = "#e74c3c";

            } else if (aqi <= 300) {

                status = "Very Unhealthy";
                description = "Health alert: everyone may experience more serious effects.";
                color = "#9b59b6";

            } else if (aqi <= 404) {

                status = "Hazardous";
                description = "Health warning: everyone may experience serious health effects.";
                color = "#7e263c";

            } else {

                status = "Extreme Hazardous";
                description = "Health warning: everyone may experience serious health effects.";
                color = "#870202";
            }

            aqiStatus.textContent = status;
            aqiDescription.textContent = description;

            // Update gauge color
            aqiProgress.style.stroke = color;
            aqiStatus.style.color = color;

            const progress = Math.min(Math.max(aqi / 500, 0), 1);

            aqiGauge.style.setProperty("--aqi-progress", progress);

            // Update accessibility label
            aqiGauge.setAttribute(
                "aria-label",
                `Air Quality Index: ${Math.round(aqi)}, ${status}`
            );

        } catch (error) {

            console.log("AQI Error:", error);

            aqiValue.textContent = "--";
            aqiStatus.textContent = "Unavailable";

            aqiDescription.textContent =
                "Air quality data is currently unavailable.";
        }


        // =========================================
        // SUN AND MOON
        // =========================================

        const sunrise = data.daily.sunrise[0];
        const sunset = data.daily.sunset[0];
       
        document.querySelector('[data-field="sunrise"]').textContent =
            new Date(sunrise).toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit'
            });
        document.querySelector('[data-field="sunset"]').textContent =
            new Date(sunset).toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit'
            });
        document.querySelector('[data-field="currentTime"]').textContent =
            new Date().toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                timeZone: data.timezone
            });
        // Sunset or sunrise handler
        updateSunPosition(
            data.daily.sunrise[0],
            data.daily.sunset[0],
            data.timezone
        );


        function updateSunPosition(sunrise, sunset, timezone) {

            const sunMarker = document.getElementById('sunMarker');

            // Get current time in searched city's timezone
            const cityTime = new Date(
                new Date().toLocaleString('en-US', {
                    timeZone: timezone
                })
            );

            // Get sunrise and sunset as local city times
            const sunriseLocal = new Date(sunrise);
            const sunsetLocal = new Date(sunset);

            const currentMinutes =
                cityTime.getHours() * 60 + cityTime.getMinutes();

            const sunriseMinutes =
                sunriseLocal.getHours() * 60 + sunriseLocal.getMinutes();

            const sunsetMinutes =
                sunsetLocal.getHours() * 60 + sunsetLocal.getMinutes();

            let progress = (currentMinutes - sunriseMinutes) /
                (sunsetMinutes - sunriseMinutes);

            progress = Math.max(0, Math.min(progress, 1));

            const x =
                Math.pow(1 - progress, 2) * 32 +
                2 * (1 - progress) * progress * 150 +
                Math.pow(progress, 2) * 268;

            const y =
                Math.pow(1 - progress, 2) * 84 +
                2 * (1 - progress) * progress * (-10) +
                Math.pow(progress, 2) * 84;

            sunMarker.setAttribute('transform', `translate(${x}, ${y})`);
        }


        // =========================================
        // DETAILS
        // =========================================

        // Find the current hour's hourly data
        const currentHour2 = `${data.current.time.slice(0, 13)}:00`;

        const currentIndex2 = data.hourly.time.findIndex(
            time => time === currentHour2
        );

        // Feels like
        document.querySelector('[data-field="feels-like"]').textContent =
            `${Math.round(data.current.apparent_temperature)}°C`;

        // Dew point
        document.querySelector('[data-field="dew-point"]').textContent =
            `${Math.round(data.hourly.dew_point_2m[currentIndex2])}°C`;

        // Visibility
        document.querySelector('[data-field="visibility"]').textContent =
            `${(data.hourly.visibility[currentIndex2] / 1000).toFixed(1)} km`;

        // Cloud cover
        document.querySelector('[data-field="cloud-cover"]').textContent =
            `${data.current.cloud_cover}%`;

        // Wind gusts
        document.querySelector('[data-field="wind-gusts"]').textContent =
            `${Math.round(data.current.wind_gusts_10m)} km/h`;

        // Pressure
        document.querySelector('[data-field="details-pressure"]').textContent =
            `${Math.round(data.current.surface_pressure)} hPa`;


    } catch (error) {

        console.error('Weather Error:', error);

        alert('Unable to fetch weather data. Please try again.');
    }

}


// =========================================
// CHANGE THEME
// =========================================

themeToggle.addEventListener('click', () => {

    const currentTheme = htmlElement.getAttribute('data-theme');

    if (currentTheme === 'light') {
        htmlElement.setAttribute('data-theme', 'dark');
    } else {
        htmlElement.setAttribute('data-theme', 'light');
    }
});


// =========================================
// SEARCH CITY
// =========================================

searchForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const city = locationInput.value.trim();

    if (!city) {
        alert('Enter Location');
        return;
    }

    const geoURL =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`;

    try {
        // Get city coordinates
        const response = await fetch(geoURL);
        if (!response.ok) {
            throw new Error('Location request failed');
        }
        const coordinateData = await response.json();
        if (!coordinateData.results || coordinateData.results.length === 0) {
            alert('City not found');
            return;
        }
        const location = coordinateData.results[0];
        // Call the same reusable weather function
        await loadWeather(location);
    } catch (error) {
        console.error('Search Error:', error);
        alert('Unable to find this location. Please try again.');
    }

});


// =========================================
// WEATHER ICONS
// =========================================

function getWeatherIcon(code, is_day) {

    if (code === 0) {

        if (is_day === 1) {
            return "icons/sun.png";
        } else {
            return "icons/waxing-gibbous.png";
        }

    } else if (code === 1 || code === 2) {

        if (is_day === 1) {
            return "icons/partly-cloudy.svg";
        } else {
            return "icons/night-cloudy.svg";
        }

    } else if (code === 3 || code === 45 || code === 48) {

        return "icons/cloud.svg";

    } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code)) {

        return "icons/rain.svg";

    }

    return "icons/cloud.svg";
}


// =========================================
// WEATHER MAP
// =========================================

document.getElementById('zoomIn').addEventListener('click', () => {
    weatherMap?.zoomIn();
});

document.getElementById('zoomOut').addEventListener('click', () => {
    weatherMap?.zoomOut();
});


let weatherMap;
let weatherMarker;
let precipitationLayer;


function initializeWeatherMap(latitude, longitude, city) {

    if (!weatherMap) {

        weatherMap = L.map('weatherMap', {
            zoomControl: false
        }).setView([latitude, longitude], 8);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(weatherMap);

    } else {

        weatherMap.setView([latitude, longitude], 8);
    }

    if (weatherMarker) {

        weatherMarker.setLatLng([latitude, longitude]);

    } else {

        weatherMarker = L.marker([latitude, longitude]).addTo(weatherMap);
    }

    weatherMarker.bindPopup(city).openPopup();
}

async function loadPrecipitationLayer(latitude, longitude) {

    try {

        const gridPoints = [];

        // Generate a 5 × 5 coordinate grid
        for (let latOffset = -2; latOffset <= 2; latOffset++) {

            for (let lonOffset = -2; lonOffset <= 2; lonOffset++) {

                gridPoints.push({
                    latitude: latitude + (latOffset * 0.08),
                    longitude: longitude + (lonOffset * 0.08)
                });
            }
        }

        // Prepare coordinates for Open-Meteo API
        const latitudes = gridPoints.map(point => point.latitude).join(',');
        const longitudes = gridPoints.map(point => point.longitude).join(',');

        const precipURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitudes}&longitude=${longitudes}&hourly=precipitation&forecast_hours=24&timezone=auto`;

        let response;
       for (let attempt = 1; attempt <= 3; attempt++) {
        response = await fetch(precipURL);
        if (response.ok) {
        break;
        }
        // Retry temporary server errors
        if (response.status !== 503 && response.status !== 429) {
        throw new Error(`Precipitation request failed: ${response.status}`);
        }
        console.log(`Precipitation retry: ${attempt}`);
       if (attempt < 3) {
        await new Promise(resolve => setTimeout(resolve, attempt * 1500));
      }
}
if (!response.ok) {
    throw new Error(`Precipitation API unavailable: ${response.status}`);
}

const weatherData = await response.json();

        const locations = Array.isArray(weatherData)
            ? weatherData
            : [weatherData];

        // Convert rainfall into heatmap points
        const heatPoints = [];

        locations.forEach((location, index) => {

            const rainfallData = location.hourly?.precipitation ?? [];

            // Calculate total rainfall over the next 24 hours
            const totalRainfall = rainfallData.reduce(
                (sum, value) => sum + (value ?? 0),
                0
            );

            if (totalRainfall > 0) {

                const intensity = Math.min(totalRainfall / 2, 1);

                heatPoints.push([
                    gridPoints[index].latitude,
                    gridPoints[index].longitude,
                    intensity
                ]);
            }
        });

        // Create or update precipitation layer
        if (!precipitationLayer) {

            precipitationLayer = L.heatLayer(heatPoints, {
                radius: 35,
                blur: 25,
                max: 1,
                minOpacity: 0.25,
                gradient: {
                    0.2: '#3b82f6',
                    0.4: '#22c55e',
                    0.6: '#facc15',
                    0.8: '#f97316',
                    1.0: '#ef4444'
                }
            }).addTo(weatherMap);

        } else {

            precipitationLayer.setLatLngs(heatPoints);
        }
    } catch (error) {

        console.error("Precipitation Map Error:", error);
    }

}


// =========================================
// MOON PHASE
// =========================================

function updateMoonPhase() {

    const moonPhaseElement = document.querySelector('[data-field="moon-phase"]');

    const moonIlluminationElement =
        document.querySelector('[data-field="moon-illumination"]');

    const moonIcon = document.querySelector('[data-field="moon-icon"]');

    const referenceNewMoon = Date.UTC(2000, 0, 6, 18, 14);

    const lunarCycle = 29.530588853;

    const dayMilliseconds = 24 * 60 * 60 * 1000;

    // Calculate current moon age
    const currentTime = Date.now();

    let moonAge = (currentTime - referenceNewMoon) / dayMilliseconds;

    moonAge = ((moonAge % lunarCycle) + lunarCycle) % lunarCycle;

    const phases = [
        'New Moon',
        'Waxing Crescent',
        'First Quarter',
        'Waxing Gibbous',
        'Full Moon',
        'Waning Gibbous',
        'Last Quarter',
        'Waning Crescent'
    ];

    const phaseIndex = Math.round((moonAge / lunarCycle) * 8) % 8;

    const phaseName = phases[phaseIndex];

    const moonIcons = {
        'New Moon': 'icons/moon-new.jpeg',
        'Waxing Crescent': 'icons/waxing-crescent.jpeg',
        'First Quarter': 'icons/first-quarter.jpeg',
        'Waxing Gibbous': 'icons/waxing-gibbous.png',
        'Full Moon': 'icons/full-moon.jpeg',
        'Waning Gibbous': 'icons/waning-gibbous.jpeg',
        'Last Quarter': 'icons/last-quarter.jpeg',
        'Waning Crescent': 'icons/waning-crescent.jpeg'
    };

    moonIcon.src = moonIcons[phaseName];

    // Calculate approximate illumination
    const illumination = Math.round(
        ((1 - Math.cos(2 * Math.PI * moonAge / lunarCycle)) / 2) * 100
    );

    // Update HTML
    moonPhaseElement.textContent = phaseName;

    moonIlluminationElement.textContent = `${illumination}%`;

    moonIcon.alt = `${phaseName} moon`;
}