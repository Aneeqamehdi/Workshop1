// Add your own OpenWeatherMap API key here.
const apiKey = "1e150c662871e52d3f7f33dcbf164ec2";
const result = document.getElementById("weatherResult");

function createUrl(city) {
  return "https://api.openweathermap.org/data/2.5/weather?q=" +
    encodeURIComponent(city) + "&units=metric&mode=xml&appid=" + apiKey;
}

function checkApiKey() {
  if (apiKey === "no key") {
    result.innerHTML = '<p class="error">Please add your OpenWeatherMap API key in js/script.js first.</p>';
    return false;
  }
  return true;
}

// AJAX request. If parseData is false, raw XML is displayed.
// If parseData is true, the XML is read and selected values are displayed.
function loadWeather(city, parseData) {
  if (!checkApiKey()) return;

  result.innerHTML = '<p class="loading">Loading weather for ' + city + '...</p>';

  const xhr = new XMLHttpRequest();
  xhr.open("GET", createUrl(city), true);

  xhr.onload = function () {
    if (xhr.status === 200) {
      if (parseData) {
        parseWeatherXml(xhr.responseText);
      } else {
        showRawXml(xhr.responseText);
      }
    } else if (xhr.status === 401) {
      showError("Invalid API key.");
    } else if (xhr.status === 404) {
      showError("City not found. Please check the city name.");
    } else {
      showError("Request failed. HTTP status: " + xhr.status);
    }
  };

  xhr.onerror = function () {
    showError("Network error. The weather data could not be loaded.");
  };

  xhr.send();
}

function showRawXml(xmlText) {
  const pre = document.createElement("pre");
  pre.textContent = xmlText;
  result.innerHTML = "<h3>Raw XML data</h3>";
  result.appendChild(pre);
}

function parseWeatherXml(xmlText) {
  const parser = new DOMParser();
  const xml = parser.parseFromString(xmlText, "text/xml");

  if (xml.querySelector("parsererror")) {
    showError("The XML response could not be parsed.");
    return;
  }

  const city = xml.querySelector("city").getAttribute("name");
  const country = xml.querySelector("country").textContent;
  const temperature = xml.querySelector("temperature").getAttribute("value");
  const humidity = xml.querySelector("humidity").getAttribute("value");
  const humidityUnit = xml.querySelector("humidity").getAttribute("unit");
  const clouds = xml.querySelector("clouds").getAttribute("value");
  const cloudName = xml.querySelector("clouds").getAttribute("name");
  const weather = xml.querySelector("weather").getAttribute("value");

  result.innerHTML = `
    <h3>Weather in ${city}, ${country}</h3>
    <p><strong>Condition:</strong> ${weather}</p>
    <div class="weather-grid">
      <div class="weather-item"><strong>Temperature</strong><br>${temperature} &deg;C</div>
      <div class="weather-item"><strong>Humidity</strong><br>${humidity} ${humidityUnit}</div>
      <div class="weather-item"><strong>Cloudiness</strong><br>${clouds}% (${cloudName})</div>
    </div>`;
}

function showError(message) {
  result.innerHTML = '<p class="error">' + message + '</p>';
}

document.getElementById("fetchRawButton").addEventListener("click", function () {
  loadWeather("Helsinki", false);
});

document.getElementById("fetchParsedButton").addEventListener("click", function () {
  loadWeather("Helsinki", true);
});

document.getElementById("citySelect").addEventListener("change", function () {
  if (this.value !== "") loadWeather(this.value, true);
});

document.getElementById("searchButton").addEventListener("click", function () {
  const city = document.getElementById("cityInput").value.trim();
  if (city === "") {
    showError("Please enter a city name.");
  } else {
    loadWeather(city, true);
  }
});

document.getElementById("cityInput").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    document.getElementById("searchButton").click();
  }
});
