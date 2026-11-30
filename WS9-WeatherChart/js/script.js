let forecast = [];
let chart;
let currentCity = "";

async function getForecast(city, apiKey) {
  const locations = await axios.get("https://api.openweathermap.org/geo/1.0/direct", {
    params: { q: city, limit: 1, appid: apiKey }
  });

  const place = locations.data[0];
  if (!place) return [];

  const response = await axios.get("https://api.openweathermap.org/data/2.5/forecast", {
    params: {
      lat: place.lat,
      lon: place.lon,
      units: "metric",
      appid: apiKey
    }
  });

  return response.data.list;
}

async function haeSaa() {
  const city = document.querySelector("#kaupunki").value.trim();
  const apiKey = document.querySelector("#apiKey").value.trim();
  const message = document.querySelector("#message");
  const loading = document.querySelector("#saaYllatys");

  message.textContent = "";
  message.className = "";

  if (!city && !apiKey) {
    showMessage("Enter a city and your API key.", true);
    return;
  }
  if (!city) {
    showMessage("Enter a city.", true);
    return;
  }
  if (!apiKey) {
    showMessage("Enter your OpenWeatherMap API key.", true);
    return;
  }

  loading.hidden = false;

  try {
    forecast = await getForecast(city, apiKey);

    if (forecast.length === 0) {
      showMessage("City not found.", true);
      return;
    }

    currentCity = city;
    document.querySelector("#cityName").textContent = city;
    localStorage.setItem("lastCity", city);
    updateSummary();
    paivitaKaavio();
    showMessage("Forecast loaded successfully.", false);
  } catch (error) {
    if (error.response && error.response.status === 401) {
      showMessage("The API key is invalid or not active yet.", true);
    } else {
      showMessage("The forecast request failed. Check the city, API key and internet connection.", true);
    }
  } finally {
    loading.hidden = true;
  }
}

function paivitaKaavio() {
  if (forecast.length === 0) return;
  if (chart) chart.destroy();

  const labels = forecast.map(entry => entry.dt_txt.slice(0, 16));
  const temperatures = forecast.map(entry => entry.main.temp);
  const chartType = document.querySelector("#chartType").value;

  chart = new Chart(document.getElementById("tempChart"), {
    type: chartType,
    data: {
      labels: labels,
      datasets: [{
        label: "Temperature °C",
        data: temperatures,
        borderColor: "#1769aa",
        backgroundColor: chartType === "bar" ? "rgba(23, 105, 170, 0.65)" : "rgba(23, 105, 170, 0.15)",
        borderWidth: 2,
        tension: 0.25,
        fill: chartType === "line"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { title: { display: true, text: "Temperature °C" } },
        x: { title: { display: true, text: "Forecast time (UTC)" } }
      }
    }
  });
}

// Own feature 1: temperature summary.
function updateSummary() {
  const temperatures = forecast.map(entry => entry.main.temp);
  const lowest = Math.min(...temperatures);
  const highest = Math.max(...temperatures);
  document.querySelector("#forecastSummary").textContent =
    `${currentCity} · ${formatTemp(lowest)} to ${formatTemp(highest)} °C`;
}

function formatTemp(value) {
  const rounded = Math.round(value);
  return rounded > 0 ? `+${rounded}` : `${rounded}`;
}

function showMessage(text, isError) {
  const message = document.querySelector("#message");
  message.textContent = text;
  message.className = isError ? "error" : "success";
}

document.querySelector("#haeSaaPainike").addEventListener("click", haeSaa);
document.querySelector("#chartType").addEventListener("change", paivitaKaavio);
document.querySelector("#kaupunki").addEventListener("keydown", event => {
  if (event.key === "Enter") haeSaa();
});

// Own feature 2: remember the last successfully searched city.
window.addEventListener("DOMContentLoaded", () => {
  const lastCity = localStorage.getItem("lastCity");
  document.querySelector("#kaupunki").value = lastCity || "Helsinki";
});
