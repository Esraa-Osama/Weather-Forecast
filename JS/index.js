const searchInput = document.querySelector("#search");
const searchBtn = document.querySelector("#searchBtn");
const alert1 = document.querySelector(".alert1");
const alert2 = document.querySelector(".alert2");
const alert3 = document.querySelector(".alert3");
const alert4 = document.querySelector(".alert4");

searchInput.addEventListener("input", function (e) {
  alert1.classList.replace("d-block", "d-none");
  alert2.classList.replace("d-block", "d-none");
  if (searchInput.value) {
    getWeatherData(e.target.value);
    alert4.classList.replace("d-block", "d-none");
  } else {
    document
      .querySelector(".weatherCards")
      .classList.replace("d-flex", "d-none");
    alert3.classList.replace("d-block", "d-none");
    alert4.classList.replace("d-none", "d-block");
  }
});

searchBtn.addEventListener("click", function (e) {
  alert1.classList.replace("d-block", "d-none");
  alert2.classList.replace("d-block", "d-none");
  if (searchInput.value) {
    getWeatherData(searchInput.value);
    alert4.classList.replace("d-block", "d-none");
  } else {
    document
      .querySelector(".weatherCards")
      .classList.replace("d-flex", "d-none");
    alert3.classList.replace("d-block", "d-none");
    alert4.classList.replace("d-none", "d-block");
  }
});

window.addEventListener("load", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        getWeatherData(`${lat},${lon}`);
        document
          .querySelector(".alert1")
          .classList.replace("d-block", "d-none");
        document
          .querySelector(".alert2")
          .classList.replace("d-block", "d-none");
      },
      () => {
        document
          .querySelector(".alert1")
          .classList.replace("d-none", "d-block");
        alert1.innerHTML =
          "Location access denied ! please allow location access to see weather in your city.";
        document
          .querySelector(".alert2")
          .classList.replace("d-block", "d-none");
      }
    );
  } else {
    alert1.classList.replace("d-block", "d-none");
    alert2.classList.replace("d-none", "d-block");
    alert2.innerHTML = "Geolocation not supported !";
  }
});

async function getWeatherData(searchValue) {
  try {
    const res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=15d1b2262c714f00bb184940240702&q=${searchValue}&days=3`
    );
    const data = await res.json();
    displayWeather(
      data.forecast.forecastday,
      data.location.name,
      data.current.wind_dir
    );
    document
      .querySelector(".weatherCards")
      .classList.replace("d-none", "d-flex");
    alert3.classList.replace("d-block", "d-none");
  } catch (error) {
    document
      .querySelector(".weatherCards")
      .classList.replace("d-flex", "d-none");
    alert3.classList.replace("d-none", "d-block");
    document.querySelector(
      ".alert3"
    ).innerHTML = `Failed to fetch weather data for '${searchValue}' !, please enter a valid city name`;
  }
}

function displayWeather(list, cityName, windDirection) {
  let blackBox = "";
  for (let i = 0; i < list.length; i++) {
    const dateObj = new Date(list[i].date);
    const day = dateObj.toLocaleDateString("en-US", { weekday: "long" });
    const date = list[i].date;
    const city = cityName;
    const icon = list[i].day.condition.icon;
    const condition = list[i].day.condition.text;
    const maxTemp = list[i].day.maxtemp_c;
    const minTemp = list[i].day.mintemp_c;
    const rainChance = list[i].day.daily_chance_of_rain;
    const wind = list[i].day.maxwind_kph;
    const windDir = windDirection;

    if (i == 0) {
      blackBox = ` <div class="col-lg-4 cardd">
            <div class="h-100">
              <header
                class="d-flex justify-content-between text-white text-opacity-75 p-2"
              >
                <span>${day}</span>
                <span>${date}</span>
              </header>
              <main class="p-4 h-75">
                <span class="text-white text-opacity-75 d-block">${city}</span>
                <p class="today's-degree text-white d-sm-inline fw-bold">${maxTemp}<sup>o</sup>C</p>
                <img src="https:${icon}" class="w-25" alt="" />
                <span class="d-block weather pb-3">${condition}</span>
              </main>
              <footer class="px-4 pb-5">
                <span><img src="images/icon-umberella.png" alt="" /></span>
                <span class="text-white text-opacity-75 pe-3">${rainChance}%</span>
                <span><img src="images/icon-wind.png" alt="" /></span>
                <span class="text-white text-opacity-75 pe-3">${wind}km/h</span>
                <span><img src="images/icon-compass.png" alt="" /></span>
                <span class="text-white text-opacity-75">${windDir}</span>
              </footer>
            </div>
          </div>`;
    } else {
      blackBox += `<div class="col-lg-4 cardd">
            <div>
              <header class="text-center text-white text-opacity-75 p-2">
                <span>${day}</span>
              </header>
              <main class="main text-center pt-5">
                <img src="https:${icon}" alt="" class="d-block pb-3 mx-auto" />
                <p class="h4 text-white">${maxTemp}<sup>o</sup>C</p>
                <p class="h6 text-white text-opacity-75 pb-3">${minTemp}<sup>o</sup>C</p>
                <span class="d-block pb-5 weather">${condition}</span>
              </main>
            </div>
          </div>`;
    }
  }

  document.getElementById("weatherCards").innerHTML = blackBox;
}
