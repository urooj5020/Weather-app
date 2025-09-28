
let btn = document.querySelector("form button")

let input = document.querySelector("form input")
let namebox = document.querySelector(".name")
let tempbox = document.querySelector(".temp")
let weatherbox = document.querySelector(".weather")
let iconbox = document.querySelector(".icon-box")
let img = iconbox.querySelector("img")
let feel = document.querySelector(".feel")
btn.addEventListener("click", (e) => {
    e.preventDefault()
    let CITY = input.value
    let URL = `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=1ee74bbc262a32507f8e70abea2f2ddf&units=metric`

    const func = async () => {
        const promise = await fetch(URL)
        const response = await promise.json()
       console.log(response)
        if (response.cod === 200) {
            let name = response.name
            let temperature = response.main.temp
            namebox.append(name)
            tempbox.append(temperature + "°C")
            feel.append(" Feels Like " + response.main.feels_like + "°C")
            let result = response.weather[0].description
            weatherbox.append(result.charAt(0).toUpperCase() + result.slice(1))
            let icon = response.weather[0].icon
            img.src = `http://openweathermap.org/img/wn/${icon}@2x.png`
        } else if (input.value == "") {
            namebox.append("Enter Area Name")
        }
        else {
            namebox.append("Error !")
        }
    }

    func()
    namebox.innerHTML = ""
    tempbox.innerHTML = ""
    weatherbox.innerHTML = ""
    feel.innerHTML = ""
    img.src = ""

})