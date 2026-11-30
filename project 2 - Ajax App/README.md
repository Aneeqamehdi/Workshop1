# Nordic Weather App
A simple bachelor-level AJAX project using HTML, CSS and native JavaScript.

## Features
- Live current-weather request with `fetch()`
- Nordic city dropdown and quick-city buttons
- Custom city search
- Temperature, description, weather icon, feels-like temperature, humidity, wind, pressure, visibility and UV index
- Dynamically added event handlers
- No external JavaScript libraries

## API
Weatherstack Current Weather API via `https://api.apilayer.net/weatherstack/current`.

url = "https://api.apilayer.net/weatherstack/current"
params = {
    "access_key": "d2da9fecaeb9f87bad06b159d596538d",
    "query": "New York"
}

## Run
Open the folder in VS Code and use Live Server on `index.html`.

## Security note
The provided API key is included in `app.js` only to match this coursework request. The Weatherstack documentation advises that access keys should not be exposed publicly. Before publishing the GitHub repository, rotate this key and use a server-side/Netlify function or other secure backend for production use.

## Publish
Push the project to GitHub and deploy the static site to Netlify.

Published app: ADD YOUR NETLIFY URL HERE
