// Date et heure actualisée
function updateDateTime() {
    const now = new Date();
    document.getElementById("datetime").innerText =
        now.toLocaleDateString() + " " + now.toLocaleTimeString();
}
setInterval(updateDateTime, 1000);
updateDateTime();


// Météo API OpenWeather
fetch("https://api.openweathermap.org/data/2.5/weather?q=Paris&units=metric&appid=YOUR_OPENWEATHER_API_KEY")
.then(response => response.json())
.then(data => {
    document.getElementById("weather").innerText =
        `Température : ${data.main.temp}°C - ${data.weather[0].description}`;
})
.catch(() => {
    document.getElementById("weather").innerText = "Erreur météo.";
});


const nombreMystere = Math.floor(Math.random() * 101);

const slider = document.getElementById("slider");
const value = document.getElementById("value");

slider.oninput = function() {
    value.innerText = this.value;
}

function verifier() {
    const choix = parseInt(slider.value);
    if (choix < nombreMystere) {
        document.getElementById("result").innerText = "Trop petit !";
    } else if (choix > nombreMystere) {
        document.getElementById("result").innerText = "Trop grand !";
    } else {
        document.getElementById("result").innerText = "Bravo ! Vous avez trouvé !";
    }
}

var xhr = new XMLHttpRequest();
xhr.onreadystatechange = function() {
if (this. readyState == 4 && this.status == 200) {
    var data = JSON.parse(this.responseText);
    document.getElementById("conversion").innerHTML = "conversion EUR → USD : " + data["rates"]["USD"];
}
};
xhr.open("GET", "https://open.er-api.com/v6/latest/EUR", true);
xhr.send();