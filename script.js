// Weather Dashboard JavaScript
const API_KEY = 'your_api_key_here'; // Replace with actual API key

function getWeather() {
    const city = document.getElementById('cityInput').value;
    
    if (!city) {
        alert('Please enter a city name');
        return;
    }
    
    // Mock weather data for demonstration
    const mockWeatherData = {
        name: city,
        main: {
            temp: Math.floor(Math.random() * 35) + 5,
            humidity: Math.floor(Math.random() * 100)
        },
        weather: [{
            description: ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'][Math.floor(Math.random() * 4)]
        }],
        wind: {
            speed: Math.floor(Math.random() * 50)
        }
    };
    
    displayWeather(mockWeatherData);
}

function displayWeather(data) {
    document.getElementById('cityName').textContent = data.name;
    document.getElementById('temperature').textContent = data.main.temp;
    document.getElementById('condition').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = data.main.humidity;
    document.getElementById('windSpeed').textContent = data.wind.speed;
    
    document.getElementById('weatherDisplay').style.display = 'block';
}

// Allow Enter key to trigger search
document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});
