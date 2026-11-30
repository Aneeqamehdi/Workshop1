let forecastData = [];
let weatherChart;
let selectedCity = "";

async function getForecast(city, apiKey) {
  const locationResponse = await axios.get(
    "https://api.openweathermap.org/geo/1.0/direct",
    {
      params: {
        q: city,
        limit: 1,
        appid: apiKey
      }
    }
  );

  const location = locationResponse.data[0];

  if (!location) {
    return [];
  }

  const forecastResponse = await axios.get(
    "https://api.openweathermap.org/data/2.5/forecast",
    {
      params: {
        lat: location.lat,
        lon: location.lon,
        units: "metric",
        appid: apiKey
      }
    }
  );

  return forecastResponse.data.list;
}

async function searchWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const apiKey = document.getElementById("apiKey").value.trim();

  clearMessage();

  if (city === "" && apiKey === "") {
    showMessage("Enter a city and API key.", true);
    return;
  }

  if (city === "") {
    showMessage("Enter a city.", true);
    return;
  }

  if (apiKey === "") {
    showMessage("Enter your OpenWeatherMap API key.", true);
    return;
  }

  document.getElementById("loadingMessage").hidden = false;

  try {
    forecastData = await getForecast(city, apiKey);

    if (forecastData.length === 0) {
      document.getElementById("forecastSection").hidden = true;
      showMessage("City not found.", true);
      return;
    }

    selectedCity = city;
    localStorage.setItem("lastWeatherCity", city);

    document.getElementById("cityName").textContent = city;
    document.getElementById("forecastSection").hidden = false;

    updateStatistics();
    updateChart();
    showMessage("Forecast loaded.", false);
  } catch (error) {
    document.getElementById("forecastSection").hidden = true;

    if (error.response && error.response.status === 401) {
      showMessage("The API key is invalid or not active.", true);
    } else {
      showMessage("Forecast could not be loaded. Check the city and internet connection.", true);
    }
  } finally {
    document.getElementById("loadingMessage").hidden = true;
  }
}

function updateStatistics() {
  const temperatures = forecastData.map(item => item.main.temp);
  const lowest = Math.min(...temperatures);
  const highest = Math.max(...temperatures);
  const total = temperatures.reduce((sum, value) => sum + value, 0);
  const average = total / temperatures.length;

  document.getElementById("lowestTemperature").textContent = formatTemperature(lowest);
  document.getElementById("highestTemperature").textContent = formatTemperature(highest);
  document.getElementById("averageTemperature").textContent = formatTemperature(average);

  document.getElementById("temperatureSummary").textContent =
    selectedCity + " · " + formatTemperature(lowest) + " to " + formatTemperature(highest);
}

function updateChart() {
  if (forecastData.length === 0) {
    return;
  }

  if (weatherChart) {
    weatherChart.destroy();
  }

  const labels = forecastData.map(item => item.dt_txt.slice(0, 16));
  const temperatures = forecastData.map(item => item.main.temp);
  const chartType = document.getElementById("chartType").value;

  weatherChart = new Chart(document.getElementById("weatherChart"), {
    type: chartType,
    data: {
      labels: labels,
      datasets: [
        {
          label: "Temperature °C",
          data: temperatures,
          borderColor: "#235b78",
          backgroundColor: "rgba(35, 91, 120, 0.55)",
          borderWidth: 2,
          tension: 0.25,
          fill: chartType === "line"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          title: {
            display: true,
            text: "Forecast time (UTC)"
          }
        },
        y: {
          title: {
            display: true,
            text: "Temperature °C"
          }
        }
      }
    }
  });
}

function formatTemperature(value) {
  const roundedValue = Math.round(value);

  if (roundedValue > 0) {
    return "+" + roundedValue + " °C";
  }

  return roundedValue + " °C";
}

function showMessage(text, isError) {
  const message = document.getElementById("message");
  message.textContent = text;
  message.className = isError ? "error" : "success";
}

function clearMessage() {
  const message = document.getElementById("message");
  message.textContent = "";
  message.className = "";
}

document.getElementById("searchButton").addEventListener("click", searchWeather);

document.getElementById("chartType").addEventListener("change", updateChart);

document.getElementById("cityInput").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchWeather();
  }
});

document.querySelectorAll(".city-button").forEach(function (button) {
  button.addEventListener("click", function () {
    document.getElementById("cityInput").value = button.dataset.city;
  });
});

window.addEventListener("DOMContentLoaded", function () {
  const lastCity = localStorage.getItem("lastWeatherCity");
  document.getElementById("cityInput").value = lastCity || "Helsinki";
});
