

let icons = document.querySelector (".icons")
let inputField = document.querySelector(".inputField")
let btn = document.querySelector("button")
const URL = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=`
const apiKey = "b99ecb51d635af6358e4bf929c6ea130";

inputField.addEventListener("click", () => {
    inputField.placeholder = ""
    inputField.style.boxShadow = "0px 0px 20px cyan"
}
)

let getFacts = async (city) => {
    let response = await fetch(URL + city + `&appid=${apiKey}`)
    let data = await response.json()
  

    document.querySelector(".cityName").innerHTML = data.name + `, ${data.sys.country}`;
    document.querySelector(".temperature").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".windSpeed").innerHTML = data.wind.speed + " km/h"
    document.querySelector(".weather").innerHTML = data.weather[0].main


    let body =  document.querySelector("body")
    if (data.weather[0].main === "Clouds") {
        icons.innerHTML = `<i class="fa-solid fa-cloud"></i>`
        body.style.backgroundImage = "url(image.jpg)"
    }
    else if (data.weather[0].main === "Clear") {
         icons.innerHTML = `<i class="fa-solid fa-sun"></i>`
         body.style.backgroundImage = "url(image2.jpg)"
    }
    else if (data.weather[0].main === "Haze") {
        icons.innerHTML = `<i class="fa-solid fa-smog"></i>`
        body.style.backgroundImage = "url(image3.jpg)"

    }
    else if (data.weather[0].main === "Rain") {
         icons.innerHTML = `<i class="fa-solid fa-cloud-rain"></i>`
         body.style.backgroundImage = "url(image4.jpg)"
    }
    else if (data.weather[0].main === "Snow") {
         icons.innerHTML = `<i class="fa-solid fa-snowflake"></i>`
         body.style.backgroundImage = "url(image5.jpg)"

    }

    
    
}

function remove(){
    let removing_contents =  document.getElementsByClassName("toRemove")
    for (const element of removing_contents) {
        element.style.display = "flex"
    }
}

    btn.addEventListener ("click", () => {
        getFacts(inputField.value)
        remove()
})
     document.addEventListener("keydown", (event) => {
        if (event.code === "Enter") {
             getFacts(  inputField.value)
              remove()
        }
       
    }
    )






