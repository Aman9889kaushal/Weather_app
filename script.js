// Get weather by city name
async function getWeatherByCity() {
    const city = document.getElementById("cityInput").value;
    if (!city) return alert("Please enter a city name!");
  
    try {
      // Convert city to lat/lon using Open-Meteo geocoding API
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
      const geoData = await geoRes.json();
  
      if (!geoData.results || geoData.results.length === 0) {
        document.getElementById("weatherResult").innerText = "❌ City not found!";
        return;
      }
  
      const { latitude, longitude, name, country } = geoData.results[0];
  
      fetchWeather(latitude, longitude, `${name}, ${country}`);
    } catch (error) {
      document.getElementById("weatherResult").innerText = "⚠️ Error fetching city weather.";
    }
  }
  
  // Get weather using GPS
  function getWeatherByGPS() {
    if (!navigator.geolocation) {
      document.getElementById("weatherResult").innerText = "❌ Geolocation not supported.";
      return;
    }
  
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchWeather(latitude, longitude, "Your Location");
      },
      () => {
        document.getElementById("weatherResult").innerText = "⚠️ Unable to fetch GPS location.";
      }
    );
  }
  
  // Fetch weather from Open-Meteo
  async function fetchWeather(lat, lon, locationName) {
    try {
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
      const data = await res.json();
  
      if (!data.current_weather) {
        document.getElementById("weatherResult").innerText = "⚠️ Weather data not available.";
        return;
      }
  
      const weather = data.current_weather;
      document.getElementById("weatherResult").innerHTML = `
        📍 <b>${locationName}</b><br>
        🌡️ Temp: ${weather.temperature}°C<br>
        💨 Wind: ${weather.windspeed} km/h<br>
        🕒 Time: ${weather.time}
      `;
    } catch (error) {
      document.getElementById("weatherResult").innerText = "⚠️ Error fetching weather data.";
    }
  }
  