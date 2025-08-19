let button = document.querySelector('.btn')
let inputCity = document.querySelector('#city')
const apiKey = "e9c48b7d40bb56fbd9e3ed1bb694cdf5";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric";

const checkWeather = async (city) => {
    const response = await fetch(apiUrl + `&q=${city}&appid=${apiKey}`)
    var data = await response.json()
    console.log(data);
    document.querySelector(".cityName").innerHTML = `${data.name}`
    document.querySelector(".temp").innerHTML = `${Math.round(data.main.temp)} °C`
    document.querySelector('.wind').innerHTML = `${data.wind.speed} kmp/h`
    document.querySelector(".humid").innerHTML = `${data.main.humidity}%`
}

button.addEventListener('click', (e) => {
    e.preventDefault()
    checkWeather(inputCity.value)
})