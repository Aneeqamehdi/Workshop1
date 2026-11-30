# **Nordic Weather App**

Nordic Weather App is a simple AJAX web application created using HTML, CSS and native JavaScript.

The application uses the Weatherstack API to retrieve live current weather information. Users can select a Nordic city from the predefined list or search for another city manually.

### **Features**

Live current-weather request with fetch()
Nordic city dropdown and quick-city buttons
Custom city search
Temperature, description, weather icon, feels-like temperature, humidity, wind, pressure, visibility and UV index
Dynamically added event handlers
No external JavaScript libraries
API
Weatherstack Current Weather API via https://api.apilayer.net/weatherstack/current.

## url = "https://api.apilayer.net/weatherstack/current" params = { "access_key": "d2da9fecaeb9f87bad06b159d596538d", "query": "New York" }

### **Run**

Open the folder in VS Code and use Live Server on index.html.

### **Security note**

The provided API key is included in app.js only to match this coursework request. The Weatherstack documentation advises that access keys should not be exposed publicly. Before publishing the GitHub repository, rotate this key and use a server-side/Netlify function or other secure backend for production use.

### **Publish**

Push the project to GitHub and deploy the static site to Netlify.

### **Live Application**

Netlify:

https://project2-ajax.netlify.app/

GitHub Pages:

https://aneeqamehdi.github.io/Workshop1/project%202%20-%20Ajax%20App/

GitHub Repository
https://github.com/Aneeqamehdi/Project2-Ajax

### **Features**
The application allows the user to:

Select a Nordic city from a dropdown list
Click quick-access Nordic city buttons
Search for any city by name
Retrieve live weather information using AJAX
View the current temperature
View the weather condition
View the feels-like temperature
View humidity
View wind speed and direction
View atmospheric pressure
View visibility
View UV index
See loading and error messages
Some predefined cities include:

Helsinki
Espoo
Tampere
Turku
Oulu
Stockholm
Gothenburg
Malmö
Oslo
Bergen
Trondheim
Copenhagen
Aarhus
Odense
Reykjavik
How the Application Works
When the user selects or searches for a city, JavaScript sends an AJAX request to the Weatherstack API.

### **The basic process is:**


User selects or enters a city.
JavaScript detects the user action using an event listener.
fetch() sends a request to the Weatherstack API.
The API returns weather information in JSON format.
JavaScript reads the JSON response.
Selected weather information is displayed on the page.
The page does not need to reload.
Example:

async function getWeather(city) {
    const response = await fetch(url);
    const data = await response.json();

    displayWeather(data);
}
