const API_URL = "https://api.apilayer.net/weatherstack/current";
// For coursework only. Before publishing publicly, move this key to a server-side environment variable.
const API_KEY = "d2da9fecaeb9f87bad06b159d596538d";

const nordicCities = ["Helsinki","Espoo","Tampere","Turku","Oulu","Stockholm","Gothenburg","Malmö","Oslo","Bergen","Trondheim","Copenhagen","Aarhus","Odense","Reykjavik"];
const citySelect=document.querySelector('#citySelect');
const citySearch=document.querySelector('#citySearch');
const searchButton=document.querySelector('#searchButton');
const result=document.querySelector('#weatherResult');
const status=document.querySelector('#status');
const cityGrid=document.querySelector('#cityGrid');

document.addEventListener('DOMContentLoaded',buildCityList);
citySelect.addEventListener('change',()=>{if(citySelect.value)getWeather(citySelect.value);});
searchButton.addEventListener('click',searchCity);
citySearch.addEventListener('keydown',e=>{if(e.key==='Enter')searchCity();});

function buildCityList(){nordicCities.forEach(city=>{const option=document.createElement('option');option.value=city;option.textContent=city;citySelect.appendChild(option);const button=document.createElement('button');button.type='button';button.className='city-button';button.textContent=city;button.addEventListener('click',()=>getWeather(city));cityGrid.appendChild(button);});}
function searchCity(){const city=citySearch.value.trim();if(!city){showStatus('Please enter a city name.',true);return;}getWeather(city);}
async function getWeather(city){result.innerHTML='';showStatus(`Loading weather for ${city}...`);try{const url=`${API_URL}?access_key=${encodeURIComponent(API_KEY)}&query=${encodeURIComponent(city)}`;const response=await fetch(url);if(!response.ok)throw new Error(`HTTP ${response.status}`);const data=await response.json();if(data.success===false)throw new Error(data.error?.info||'Weather API error');if(!data.location||!data.current)throw new Error('Weather information was not returned.');displayWeather(data);showStatus('Current weather loaded.');}catch(error){console.error(error);showStatus(`Could not load weather: ${error.message}`,true);}}
function displayWeather(data){const location=data.location,current=data.current;const card=document.createElement('article');card.className='weather-card';const left=document.createElement('div');const place=document.createElement('p');place.className='country';place.textContent=[location.name,location.region,location.country].filter(Boolean).join(', ');const title=document.createElement('h2');title.textContent=`${current.temperature} °C`;const description=document.createElement('p');description.className='description';description.textContent=(current.weather_descriptions||[]).join(', ')||'Current conditions';left.append(place,title,description);if(current.weather_icons&&current.weather_icons[0]){const img=document.createElement('img');img.src=current.weather_icons[0];img.alt=description.textContent;left.prepend(img);}const details=document.createElement('div');details.className='details';addDetail(details,'Feels like',`${current.feelslike} °C`);addDetail(details,'Humidity',`${current.humidity}%`);addDetail(details,'Wind',`${current.wind_speed} km/h ${current.wind_dir||''}`);addDetail(details,'Pressure',`${current.pressure} mb`);addDetail(details,'Visibility',`${current.visibility} km`);addDetail(details,'UV index',current.uv_index);card.append(left,details);result.appendChild(card);}
function addDetail(parent,label,value){const item=document.createElement('div');const l=document.createElement('span');l.textContent=label;const v=document.createElement('strong');v.textContent=value;item.append(l,v);parent.appendChild(item);}
function showStatus(message,error=false){status.textContent=message;status.className=error?'status error':'status';}
