
/* =========================================
   SKYCAST - LIVE WEATHER DASHBOARD
   ASYNCHRONOUS JAVASCRIPT & RESTFUL APIs
========================================= */

// YOUR OPENWEATHER API KEY
const API_KEY = "1a6601c30de6980efd6449680a60ae80";


// HTML ELEMENTS
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusMessage = document.getElementById("statusMessage");

const weatherDashboard =
    document.getElementById("weatherDashboard");

const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");

const temperature = document.getElementById("temperature");
const weatherDescription =
    document.getElementById("weatherDescription");

const weatherIcon = document.getElementById("weatherIcon");
const feelsLike = document.getElementById("feelsLike");

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const uvIndex = document.getElementById("uvIndex");

const maxTemp = document.getElementById("maxTemp");
const minTemp = document.getElementById("minTemp");


// HIDE DASHBOARD UNTIL WEATHER IS FETCHED
weatherDashboard.style.display = "none";


// API URL
const API_URL =
    "https://api.openweathermap.org/data/2.5/weather";



// =========================================
// FETCH WEATHER DATA WITH ERROR HANDLING
// =========================================

async function fetchWeather(city) {

    try {

        // SHOW LOADING STATE
        statusMessage.textContent =
            `Searching weather for ${city}...`;

        searchBtn.disabled = true;
        searchBtn.textContent = "Loading...";

        // HIDE PREVIOUS WEATHER
        weatherDashboard.style.display = "none";

        // CREATE API URL
        const url =
            `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        // FETCH API RESPONSE
        const response = await fetch(url);

        // HANDLE API ERRORS
        if (!response.ok) {

            const errorData = await response.json();

            if (response.status === 404) {
                throw new Error(
                    "City not found. Please enter a valid city name."
                );
            }

            if (response.status === 401) {
                throw new Error(
                    "Invalid API key. Please check your API key."
                );
            }

            if (response.status === 429) {
                throw new Error(
                    "Too many requests. Please try again later."
                );
            }

            throw new Error(
                errorData.message || "Something went wrong."
            );
        }

        // CONVERT RESPONSE INTO JSON
        const data = await response.json();

        // VALIDATE RESPONSE DATA
        if (
            !data.main ||
            !data.weather ||
            !data.weather[0] ||
            !data.wind ||
            !data.sys
        ) {
            throw new Error(
                "Weather information is incomplete."
            );
        }

        // DISPLAY WEATHER
        displayWeather(data);

        statusMessage.textContent =
            `Weather successfully loaded for ${data.name}!`;

    }

    catch (error) {

        console.error("Weather Error:", error);

        statusMessage.textContent =
            error.message ||
            "Unable to retrieve weather information.";

        weatherDashboard.style.display = "none";

    }

    finally {

        // RESTORE BUTTON
        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }

}



// =========================================
// SEARCH FORM EVENT LISTENER
// =========================================

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    // EMPTY INPUT VALIDATION
    if (!city) {

        statusMessage.textContent =
            "Please enter a city name.";

        cityInput.focus();

        return;

    }

    // API KEY VALIDATION
    if (
        !API_KEY ||
        API_KEY === "YOUR_API_KEY_HERE"
    ) {

        statusMessage.textContent =
            "Please configure your API key.";

        return;

    }

    // FETCH WEATHER
    fetchWeather(city);

});

// =========================================
// DISPLAY WEATHER DATA ON THE DASHBOARD
// =========================================

function displayWeather(data) {

    // CITY INFORMATION
    cityName.textContent = data.name;
    countryName.textContent = data.sys.country;


    // TEMPERATURE INFORMATION
    temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;


    // WEATHER DESCRIPTION
    weatherDescription.textContent =
        data.weather[0].description;


    // WEATHER ICON
    const weatherCondition =
        data.weather[0].main.toLowerCase();

    const weatherIcons = {
        clear: "☀️",
        clouds: "☁️",
        rain: "🌧️",
        drizzle: "🌦️",
        thunderstorm: "⛈️",
        snow: "❄️",
        mist: "🌫️",
        smoke: "🌫️",
        haze: "🌫️",
        dust: "🌪️",
        fog: "🌫️",
        sand: "🌪️",
        ash: "🌋",
        squall: "💨",
        tornado: "🌪️"
    };

    weatherIcon.textContent =
        weatherIcons[weatherCondition] || "🌤️";


    // HUMIDITY
    humidity.textContent =
        `${data.main.humidity}%`;


    // WIND SPEED
    windSpeed.textContent =
        `${data.wind.speed} m/s`;


    // UV INDEX
    // Current Weather API does not provide UV data.
    uvIndex.textContent = "N/A";


    // MAXIMUM TEMPERATURE
    maxTemp.textContent =
        `${Math.round(data.main.temp_max)}°C`;


    // MINIMUM TEMPERATURE
    minTemp.textContent =
        `${Math.round(data.main.temp_min)}°C`;


    // SHOW WEATHER DASHBOARD
    weatherDashboard.style.display = "grid";

}

// =========================================
// AUTOMATIC WEATHER LOADING
// =========================================

// Display Chennai weather when the website opens

window.addEventListener("DOMContentLoaded", function() {

    fetchWeather("Chennai");

});
