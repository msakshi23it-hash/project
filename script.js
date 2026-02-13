// script.js
const apiKey = 'YOUR_OPENWEATHERMAP_KEY'; // get free API key

const elements = {
  input: document.getElementById('locationInput'),
  searchBtn: document.getElementById('searchBtn'),
  geoBtn: document.getElementById('geoBtn'),
  weatherInfo: document.getElementById('weatherInfo'),
  cityName: document.getElementById('cityName'),
  icon: document.getElementById('icon'),
  temp: document.getElementById('temp'),
  description: document.getElementById('description'),
  humidity: document.getElementById('humidity'),
  wind: document.getElementById('wind'),
};

async function fetchWeather(query) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?${query}&units=metric&appid=${apiKey}`
    );
    if (!res.ok) throw new Error('Location not found');
    const data = await res.json();
    updateDisplay(data);
  } catch (e) {
    alert(e.message);
  }
}

function updateDisplay(data) {
  elements.cityName.textContent = `${data.name}, ${data.sys.country}`;
  elements.icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  elements.temp.textContent = `${Math.round(data.main.temp)}°C`;
  elements.description.textContent = data.weather[0].description;
  elements.humidity.textContent = data.main.humidity;
  elements.wind.textContent = data.wind.speed;
  elements.weatherInfo.hidden = false;
}

elements.searchBtn.addEventListener('click', () => {
  const city = elements.input.value.trim();
  if (city) fetchWeather(`q=${encodeURIComponent(city)}`);
});

elements.geoBtn.addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      fetchWeather(`lat=${latitude}&lon=${longitude}`);
    }, () => alert('Location access denied.'));
  } else {
    alert('Geolocation not available.');
  }
});
