// const data = null;

// const xhr = new XMLHttpRequest();
// xhr.withCredentials = true;

// xhr.addEventListener('readystatechange', function () {
// 	if (this.readyState === this.DONE) {
// 		console.log(this.responseText);
// 	}
// });

// xhr.open('GET', 'http://api.weatherapi.com/v1/current.json?key=&q=delhi&aqi=yes');
// xhr.setRequestHeader('x-rapidapi-key', 'b76148b4f0mshc68e71946677e65p143a41jsndeb50f32a17b');
// xhr.setRequestHeader('x-rapidapi-host', 'weather-by-api-ninjas.p.rapidapi.com');

// xhr.send(data);
const API_KEY = "2c988a0659094050b47155545251712"; // 👈 put your key here

function getWeather() {
  const city = document.getElementById("city").value;

  if (city === "") {
    alert("Please enter city name");
    return;
  }

  fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`)
    .then(response => response.json())
    .then(data => {
      document.getElementById("weather").classList.remove("hidden");

      document.getElementById("location").innerText =
        `${data.location.name}, ${data.location.country}`;

      document.getElementById("temp").innerText =
        data.current.temp_c;

      document.getElementById("condition").innerText =
        data.current.condition.text;

      document.getElementById("wind").innerText =
        data.current.wind_kph;
    })
    .catch(error => {
      alert("City not found");
      console.error(error);
    });
}
