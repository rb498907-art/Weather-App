const apiKey = "828dc4102486b614f810a7b778696e1e"; // Replace with your OpenWeather API key
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const messageBox = document.getElementById("message");
const cityName = document.getElementById("cityName");
const weatherDesc = document.getElementById("weatherDesc");
const weatherIcon = document.getElementById("weatherIcon");
const tempEl = document.getElementById("temp");
const feelsLikeEl = document.getElementById("feelsLike");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

function showMessage(text, isError = false) {
  messageBox.textContent = text;
  messageBox.classList.toggle("message--error", isError);
  messageBox.classList.toggle("message--visible", !!text);
}

function formatTemperature(value) {
  return `${Math.round(value)}°C`;
}

async function fetchWeather(city) {
  if (!apiKey || apiKey === "YOUR_OPENWEATHER_API_KEY") {
    showMessage("Add your OpenWeather API key to weather.js before searching.", true);
    return;
  }

  const endpoint = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

  try {
    showMessage("Loading weather...");
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    renderWeather(data);
  } catch (error) {
    weatherInfo.classList.add("hidden");
    showMessage(error.message || "Unable to load weather.", true);
  }
}

function renderWeather(data) {
  const { name, main, weather, wind } = data;
  cityName.textContent = `${name}, ${data.sys?.country || ""}`;
  weatherDesc.textContent = weather[0]?.description || "Clear skies";
  tempEl.textContent = formatTemperature(main.temp);
  feelsLikeEl.textContent = formatTemperature(main.feels_like);
  humidityEl.textContent = `${main.humidity}%`;
  windEl.textContent = `${Math.round(wind.speed)} m/s`;

  const iconCode = weather[0]?.icon;
  weatherIcon.src = iconCode ? `https://openweathermap.org/img/wn/${iconCode}@2x.png` : "";
  weatherIcon.alt = weather[0]?.description || "Weather icon";

  weatherInfo.classList.remove("hidden");
  showMessage("");
}

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) {
    showMessage("Please enter a city name.", true);
    return;
  }
  fetchWeather(city);
});
