# Workshop 9: JavaScript Libraries

A simple five-day weather chart built with Axios, Chart.js and the OpenWeatherMap APIs.

## Files
- `index.html` - page structure and library imports
- `css/style.css` - responsive styling
- `js/script.js` - API requests, validation and chart logic

## Features
- Search by city
- API key entered in the browser, not stored in the project
- Axios requests the city's coordinates and five-day/three-hour forecast
- Chart.js line and bar chart selector
- Temperatures shown in Celsius
- Error messages for empty fields, unknown cities and invalid keys
- Own addition: forecast minimum/maximum temperature summary
- Extra addition: remembers the last successfully searched city with localStorage


## Suggested tests
- Search Helsinki and Vantaa.
- Switch Line to Bar.
- Try an empty field.
- Try `Xyzabc123`.
- Search Tampere, refresh the page, and verify that Tampere remains in the city field.

## Submission description
I used Axios to retrieve city coordinates and the five-day forecast from OpenWeatherMap. Chart.js displays all three-hour temperatures as either a line or bar chart. I added a minimum/maximum temperature summary and used localStorage to remember the last successfully searched city. I tested Helsinki, Tampere, empty inputs, an unknown city and both chart types.

## Security note
Enter API KEY in the password field when testing. It is not added to Script.js as hardcoded.
Api key: 1e150c662871e52d3f7f33dcbf164ec2
