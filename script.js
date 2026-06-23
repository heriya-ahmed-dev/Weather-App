Api_key = '25891d465b365d5c39e3fa4cbf2d82d9';
Api_url = 'https://api.openweathermap.org/data/2.5/weather?q=';
const search_bar = document.getElementById('search-bar')
const search_icon = document.getElementById('search-icon')
async function weatherData(city){
     const response = await fetch(Api_url + city + "&units=metric" + `&appid=${Api_key}`)
     const data = await response.json()
    //  console.log(data)
     
     let weather_img = document.getElementById('image')

     document.getElementById('place').innerHTML = data.name;
     document.getElementById('temp').innerHTML = "Temp: "+data.main.temp + " °C" ;
     document.getElementById('humid').innerHTML= "Humidity "+ data.main.humidity + " %";
     document.getElementById('wind').innerHTML = "Wind "+ data.wind.speed + "km/h";
     if(data.cod !== 200){
        alert('Please inter correct Country name')
        return
     }

    if(data.weather[0].main == 'Clouds'){
        weather_img.src ='./Image/clouds.png';
    }
    else if(data.weather[0].main == 'Clear'){
        weather_img.src= "./Image/clear.png" ;
         weather_img.alt="Clear"
    }
    else if(data.weather[0].main == 'Rain'){
        weather_img.src = './Image/rain.png'
    }
    else if(data.weather[0].main == 'Snow'){
        weather_img.src = './Image/snow.png'
    }
    else if(data.weather[0].main == 'Wind'){
        weather_img.src = './Image/wind.png'
    }
    else if(data.weather[0].main == 'Mist'){
        weather_img.src="./Image/mist.png"
    }

    

}
search_icon.addEventListener('click',()=>{
    weatherData(search_bar.value)
})



