// Exercise 1: JSON basics

const employeeText = `{
    "employees": [
        {
            "firstName": "Ali",
            "lastName": "Khan",
            "email": "ali.khan@example.com",
            "jobTitle": "Developer"
        },
        {
            "firstName": "Ayesha",
            "lastName": "Ahmed",
            "email": "ayesha.ahmed@example.com",
            "jobTitle": "Designer"
        },
        {
            "firstName": "Hamza",
            "lastName": "Malik",
            "email": "hamza.malik@example.com",
            "jobTitle": "Tester"
        },
        {
            "firstName": "Fatima",
            "lastName": "Shah",
            "email": "fatima.shah@example.com",
            "jobTitle": "Analyst"
        },
        {
            "firstName": "John",
            "lastName": "Doe",
            "email": "john.doe@example.com",
            "jobTitle": "Developer"
        },
        {
            "firstName": "Anna",
            "lastName": "Smith",
            "email": "anna.smith@example.com",
            "jobTitle": "Designer"
        },
        {
            "firstName": "Peter",
            "lastName": "Jones",
            "email": "peter.jones@example.com",
            "jobTitle": "Tester"
        }
    ]
}`;

const employeeData = JSON.parse(employeeText);

function showEmployeeNames() {
    const result = document.getElementById("employeeData");
    let output = "<h3>Employee names</h3>";

    for (const employee of employeeData.employees) {
        output += `<div class="employee">${employee.firstName} ${employee.lastName}</div>`;
    }

    result.innerHTML = output;
}

function showEmployeeDetails() {
    const result = document.getElementById("employeeData");
    let output = "<h3>All employee details</h3>";

    for (const employee of employeeData.employees) {
        output += `
            <div class="employee">
                <strong>Name:</strong> ${employee.firstName} ${employee.lastName}<br>
                <strong>Email:</strong> ${employee.email}<br>
                <strong>Job title:</strong> ${employee.jobTitle}
            </div>
        `;
    }

    result.innerHTML = output;
}

// Exercise 2: AJAX request to OMDb

const movieUrls = [
    "https://www.omdbapi.com/?s=pakistan&apikey=cbbc6750",
    "https://www.omdbapi.com/?s=bollywood&apikey=cbbc6750",
    "https://www.omdbapi.com/?s=star+wars&apikey=cbbc6750"
];
const movieUrl = movieUrls[0];

function loadRawMovieData() {
    const result = document.getElementById("rawdata");
    result.innerHTML = '<p class="loading">Loading raw movie data...</p>';

    const xhr = new XMLHttpRequest();
    xhr.open("GET", movieUrl, true);

    xhr.onload = function () {
        if (xhr.status === 200) {
            const pre = document.createElement("pre");
            pre.textContent = xhr.responseText;
            result.innerHTML = "";
            result.appendChild(pre);
        } else {
            showMovieError("Request failed. HTTP status: " + xhr.status);
        }
    };

    xhr.onerror = function () {
        showMovieError("A network error occurred while loading movie data.");
    };

    xhr.send();
}

function loadParsedMovieData() {
    const result = document.getElementById("rawdata");
    result.innerHTML = '<p class="loading">Loading Pakistani, Hindi and other movie data...</p>';

    let allMovies = [];
    let completedRequests = 0;

    for (const url of movieUrls) {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", url, true);

        xhr.onload = function () {
            if (xhr.status === 200) {
                const data = JSON.parse(xhr.responseText);
                if (data.Response !== "False" && data.Search) {
                    allMovies = allMovies.concat(data.Search);
                }
            }

            completedRequests++;
            if (completedRequests === movieUrls.length) {
                if (allMovies.length > 0) {
                    displayMovieTable(allMovies);
                } else {
                    showMovieError("No movie results were found.");
                }
            }
        };

        xhr.onerror = function () {
            completedRequests++;
            if (completedRequests === movieUrls.length && allMovies.length > 0) {
                displayMovieTable(allMovies);
            }
        };

        xhr.send();
    }
}

function displayMovieTable(movies) {
    const result = document.getElementById("rawdata");
    let tableRows = "";

    for (const movie of movies) {
        let poster = "No image";

        if (movie.Poster !== "N/A") {
            poster = `<img class="poster" src="${movie.Poster}" alt="Poster of ${movie.Title}">`;
        }

        tableRows += `
            <tr>
                <td>${poster}</td>
                <td>${movie.Title}</td>
                <td>${movie.Year}</td>
                <td>${movie.Type}</td>
            </tr>
        `;
    }

    result.innerHTML = `
        <h3>Pakistani, Hindi and other movie results</h3>
        <table>
            <thead>
                <tr>
                    <th>Poster</th>
                    <th>Title</th>
                    <th>Year</th>
                    <th>Type</th>
                </tr>
            </thead>
            <tbody>${tableRows}</tbody>
        </table>
    `;
}

function showMovieError(message) {
    document.getElementById("rawdata").innerHTML =
        `<p class="error">${message}</p>`;
}

// Exercise 3: AJAX request to OpenWeatherMap

// Register at https://openweathermap.org/api and place API key below.
const weatherApiKey = "1e150c662871e52d3f7f33dcbf164ec2";

function loadWeather(city) {
    const result = document.getElementById("weatherData");

    if (!city) {
        result.innerHTML = '<p class="error">Please select or enter a city.</p>';
        return;
    }

    if (weatherApiKey === "no key") {
        result.innerHTML = `
            <p class="error">
                Add your OpenWeatherMap API key to the weatherApiKey variable in js/script.js.
            </p>
        `;
        return;
    }

    result.innerHTML = `<p class="loading">Loading weather for ${city}...</p>`;

    const weatherUrl =
        "https://api.openweathermap.org/data/2.5/weather?q=" +
        encodeURIComponent(city) +
        "&units=metric&appid=" +
        weatherApiKey;

    const xhr = new XMLHttpRequest();
    xhr.open("GET", weatherUrl, true);

    xhr.onload = function () {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            displayWeather(data);
        } else if (xhr.status === 404) {
            showWeatherError("City was not found. Check the spelling and try again.");
        } else if (xhr.status === 401) {
            showWeatherError("The weather API key is missing or invalid.");
        } else {
            showWeatherError("Request failed. HTTP status: " + xhr.status);
        }
    };

    xhr.onerror = function () {
        showWeatherError("A network error occurred while loading weather data.");
    };

    xhr.send();
}

function displayWeather(data) {
    const result = document.getElementById("weatherData");
    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    result.innerHTML = `
        <h3>Weather in ${data.name}, ${data.sys.country}</h3>
        <img class="weather-icon" src="${iconUrl}" alt="${data.weather[0].description}">
        <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
        <p><strong>Feels like:</strong> ${data.main.feels_like} °C</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Cloud cover:</strong> ${data.clouds.all}%</p>
        <p><strong>Description:</strong> ${data.weather[0].description}</p>
    `;
}

function showWeatherError(message) {
    document.getElementById("weatherData").innerHTML =
        `<p class="error">${message}</p>`;
}

// Event listeners

document.getElementById("showNamesButton").addEventListener("click", showEmployeeNames);
document.getElementById("showDetailsButton").addEventListener("click", showEmployeeDetails);
document.getElementById("rawMovieButton").addEventListener("click", loadRawMovieData);
document.getElementById("parsedMovieButton").addEventListener("click", loadParsedMovieData);

document.getElementById("citySelect").addEventListener("change", function () {
    loadWeather(this.value);
});

document.getElementById("searchWeatherButton").addEventListener("click", function () {
    const city = document.getElementById("cityInput").value.trim();
    loadWeather(city);
});

document.getElementById("cityInput").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        loadWeather(this.value.trim());
    }
});
