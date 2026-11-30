# Nordic Weather

## Description

Nordic Weather is a small JavaScript application that displays a five-day weather forecast for a city. I built it for Project 3 in Web Development 1. The main purpose was to practise using external JavaScript libraries in a working application.

Enter API KEY in the password field when testing. It is not added to Script.js as hardcoded. 
### Api key: 1e150c662871e52d3f7f33dcbf164ec2

## Libraries and API

- Axios is used to send requests to OpenWeatherMap.
- Chart.js is used to draw the temperature chart.
- OpenWeatherMap Geocoding API finds the coordinates of the city.
- OpenWeatherMap 5 Day / 3 Hour Forecast API provides the forecast.

## Features

- Search by city name
- Quick buttons for Helsinki, Stockholm, Oslo and Copenhagen
- Five-day forecast in three-hour intervals
- Line and bar chart options
- Celsius temperatures
- Lowest, highest and average temperature
- Remembers the last successfully searched city
- Messages for empty fields, unknown cities and invalid API keys
- Responsive layout

## How to run

1. Download or clone the project.
2. Open the project folder in Visual Studio Code.
3. Run `index.html` using the Live Server extension.
4. Enter a city and an OpenWeatherMap API key.
5. Click **Search**.
6. Change the chart type between Line and Bar.

The API key is entered on the page and is not stored in the source files.

## Testing

I tested the following cities:

- Helsinki
- Tampere
- Stockholm
- Oslo
- Copenhagen
- Karachi

I also tested an empty city field, an empty API-key field, the unknown city `Xyzabc123`, an invalid API key, both chart types and page refresh after a successful search.

## What I added

I added quick buttons for Nordic capitals and three simple forecast statistics: lowest, highest and average temperature. I also used localStorage to remember the last successfully searched city.

## What I learned

I learned how Axios can be used with async and await to request information from an API. I also learned how to prepare API data for Chart.js and redraw a chart when the user changes its type. Error handling was important because the application needs to respond clearly when the city or API key is incorrect.

## Sources

- OpenWeatherMap API documentation: https://openweathermap.org/api
- Axios documentation: https://axios-http.com/docs/intro
- Chart.js documentation: https://www.chartjs.org/docs/latest/

The application code was written for this course project. The sources above were used to understand the libraries and API structure.
