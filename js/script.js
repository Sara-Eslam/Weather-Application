var apikey = '59cd3815e12842f0a13205333251011';
var input = document.querySelector("input");
var findBtn = document.querySelector(".find");
var alertParagraph = document.querySelector(".alert");
var spinner=document.querySelector("#spinner");
async function getWeather(value) {
    spinner.classList.replace("d-none","d-block");
    var response = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=${apikey}&q=${value}&days=3&aqi=no&alerts=no`);
    var data = await response.json();
    spinner.classList.replace("d-block","d-none");
    console.log(data);
    displayWeatherInfo(data);
}
window.addEventListener("load", function() {
    getWeather("cairo");
});

findBtn.addEventListener('click', function () {
    if (input.value === '') {
        alertParagraph.classList.replace("d-none", "d-block");
    } else {
        alertParagraph.classList.replace("d-block", "d-none");
        getWeather(input.value);
    }
});


function displayWeatherInfo(data) {
    var days = data.forecast.forecastday;
    var date1 = new Date(days[0].date);
    var date2 = new Date(days[1].date);
    var date3 = new Date(days[2].date);
    var formattedDate = date1.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
    var dayName1 = date1.toLocaleDateString("en-GB", { weekday: "long" });
    var dayName2 = date2.toLocaleDateString("en-GB", { weekday: "long" });
    var dayName3 = date3.toLocaleDateString("en-GB", { weekday: "long" });

    var current = {
        temp: data.current.temp_c,
        weatherState: data.current.condition.text,
        icon: "https:" + data.current.condition.icon,
        humidity: data.current.humidity,
        windSpeed: data.current.wind_kph,
        windDir: data.current.wind_dir
    };
    var secondDay = {
        icon:"https:" + days[1].day.condition.icon,
        maxTemp: days[1].day.maxtemp_c,
        minTemp: days[1].day.mintemp_c,
        weatherState: days[1].day.condition.text
    };
    var thirdDay = {
        icon:"https:" + days[2].day.condition.icon,
        maxTemp: days[2].day.maxtemp_c,
        minTemp: days[2].day.mintemp_c,
        weatherState: days[2].day.condition.text
    };

    var content = `
        <div class="col-lg-3 col-md-4 p-0 one pb-5">
            <div class="div-header pt-2 px-3 d-flex justify-content-between">
                <p>${dayName1}</p>
                <p>${formattedDate}</p>
            </div>
            <div class="temp px-3 mt-5">
                <p class="fs-3 name">${data.location.name}</p>
                <span class="cur-temp">${current.temp}&nbsp;&deg;C</span>
                <img src="${current.icon}" alt="">
                <p class="weather">${current.weatherState}</p>
                <span class="num"><img src="./images/icon-umberella.png" alt=""> ${current.humidity}%</span>
                <span class="ms-2 num"><img src="./images/icon-wind.png" alt=""> ${current.windSpeed}km/h</span>
                <span class="ms-2 num"><img src="./images/icon-compass.png" alt=""> ${getWindDirectionFull(current.windDir)}</span>
            </div>
        </div>
        <div class="col-lg-3 col-md-4 p-0 two pb-5">
            <div class="div-header pt-2 px-3 d-flex justify-content-center">
                <p>${dayName2}</p>
            </div>
            <div class="temp text-center mt-5">
                <img src="${secondDay.icon}" alt="">
                <p class="fs-4">${secondDay.maxTemp}&nbsp;&deg;C</p>
                <span class="fs-5 min">${secondDay.minTemp}&nbsp;&deg;</span>
                <p class="weather  mt-3">${secondDay.weatherState}</p>
            </div>
        </div>
        <div class="col-lg-3 col-md-4 p-0 three pb-5">
            <div class="div-header pt-2 px-3 d-flex justify-content-center">
                <p>${dayName3}</p>
            </div>
            <div class="temp text-center mt-5">
                <img src="${thirdDay.icon}" alt="">
                <p class="fs-4">${thirdDay.maxTemp}&nbsp;&deg;C</p>
                <span class="fs-5 min">${thirdDay.minTemp}&nbsp;&deg;</span>
                <p class="weather  mt-3">${thirdDay.weatherState}</p>
            </div>
        </div>
    `;

    document.querySelector(".row").innerHTML = content;
}
function getWindDirectionFull(code) {
    const directions = {
        N: "North",
        NNE: "Northeast",
        NE: "Northeast",
        ENE: "Northeast",
        E: "East",
        ESE: "Southeast",
        SE: "Southeast",
        SSE: "Southeast",
        S: "South",
        SSW: "Southwest",
        SW: "Southwest",
        WSW: "Southwest",
        W: "West",
        WNW: "Northwest",
        NW: "Northwest",
        NNW: "Northwest"
    };
    return directions[code];
}
