const API_KEY = `bfed8edc9f927825ae319889c46524b5`;
// Todays' Forecast
const searchInput = document.querySelector(".search-input");
const temperature = document.querySelector("#temperature");
const wt = document.querySelector("#wt");
const wtIcon = document.querySelector(".wt-icon");
const celfer = document.querySelector("#cel-fer");
const celcius = document.querySelector("#C");
const fahrenheit = document.querySelector("#F");
const cityName = document.querySelector("#cityName");
const countryCode = document.querySelector("#countryCode");
const tempUpdate = document.querySelector(".temp-update");
const changeLocation = document.querySelector("#changeLocation");

const Humidity = document.querySelector("#Humidity");
const Visibility = document.querySelector("#Visibility");
const Sunrise = document.querySelector("#Sunrise");
const Pressure = document.querySelector("#Pressure");
const wind = document.querySelector("#wind");
const Sunset = document.querySelector("#Sunset");

const minTemp = document.querySelector("#min-temp");
const maxTemp = document.querySelector("#max-temp");
const feel = document.querySelector("#feel");

const timeFormat = document.querySelector("#t-tf");
const dateFormat = document.querySelector("#date");
const hourlyForecastDetails = document.querySelector("#hourlyForecastDetails");


const countrydetails = [ 
    {name: 'Afghanistan', code: 'AF'}, 
    {name: 'Åland Islands', code: 'AX'}, 
    {name: 'Albania', code: 'AL'}, 
    {name: 'Algeria', code: 'DZ'}, 
    {name: 'American Samoa', code: 'AS'}, 
    {name: 'AndorrA', code: 'AD'}, 
    {name: 'Angola', code: 'AO'}, 
    {name: 'Anguilla', code: 'AI'}, 
    {name: 'Antarctica', code: 'AQ'}, 
    {name: 'Antigua and Barbuda', code: 'AG'}, 
    {name: 'Argentina', code: 'AR'}, 
    {name: 'Armenia', code: 'AM'}, 
    {name: 'Aruba', code: 'AW'}, 
    {name: 'Australia', code: 'AU'}, 
    {name: 'Austria', code: 'AT'}, 
    {name: 'Azerbaijan', code: 'AZ'}, 
    {name: 'Bahamas', code: 'BS'}, 
    {name: 'Bahrain', code: 'BH'}, 
    {name: 'Bangladesh', code: 'BD'}, 
    {name: 'Barbados', code: 'BB'}, 
    {name: 'Belarus', code: 'BY'}, 
    {name: 'Belgium', code: 'BE'}, 
    {name: 'Belize', code: 'BZ'}, 
    {name: 'Benin', code: 'BJ'}, 
    {name: 'Bermuda', code: 'BM'}, 
    {name: 'Bhutan', code: 'BT'}, 
    {name: 'Bolivia', code: 'BO'}, 
    {name: 'Bosnia and Herzegovina', code: 'BA'}, 
    {name: 'Botswana', code: 'BW'}, 
    {name: 'Bouvet Island', code: 'BV'}, 
    {name: 'Brazil', code: 'BR'}, 
    {name: 'British Indian Ocean Territory', code: 'IO'}, 
    {name: 'Brunei Darussalam', code: 'BN'}, 
    {name: 'Bulgaria', code: 'BG'}, 
    {name: 'Burkina Faso', code: 'BF'}, 
    {name: 'Burundi', code: 'BI'}, 
    {name: 'Cambodia', code: 'KH'}, 
    {name: 'Cameroon', code: 'CM'}, 
    {name: 'Canada', code: 'CA'}, 
    {name: 'Cape Verde', code: 'CV'}, 
    {name: 'Cayman Islands', code: 'KY'}, 
    {name: 'Central African Republic', code: 'CF'}, 
    {name: 'Chad', code: 'TD'}, 
    {name: 'Chile', code: 'CL'}, 
    {name: 'China', code: 'CN'}, 
    {name: 'Christmas Island', code: 'CX'}, 
    {name: 'Cocos (Keeling) Islands', code: 'CC'}, 
    {name: 'Colombia', code: 'CO'}, 
    {name: 'Comoros', code: 'KM'}, 
    {name: 'Congo', code: 'CG'}, 
    {name: 'Congo, The Democratic Republic of the', code: 'CD'}, 
    {name: 'Cook Islands', code: 'CK'}, 
    {name: 'Costa Rica', code: 'CR'}, 
    {name: 'Cote D\'Ivoire', code: 'CI'}, 
    {name: 'Croatia', code: 'HR'}, 
    {name: 'Cuba', code: 'CU'}, 
    {name: 'Cyprus', code: 'CY'}, 
    {name: 'Czech Republic', code: 'CZ'}, 
    {name: 'Denmark', code: 'DK'}, 
    {name: 'Djibouti', code: 'DJ'}, 
    {name: 'Dominica', code: 'DM'}, 
    {name: 'Dominican Republic', code: 'DO'}, 
    {name: 'Ecuador', code: 'EC'}, 
    {name: 'Egypt', code: 'EG'}, 
    {name: 'El Salvador', code: 'SV'}, 
    {name: 'Equatorial Guinea', code: 'GQ'}, 
    {name: 'Eritrea', code: 'ER'}, 
    {name: 'Estonia', code: 'EE'}, 
    {name: 'Ethiopia', code: 'ET'}, 
    {name: 'Falkland Islands (Malvinas)', code: 'FK'}, 
    {name: 'Faroe Islands', code: 'FO'}, 
    {name: 'Fiji', code: 'FJ'}, 
    {name: 'Finland', code: 'FI'}, 
    {name: 'France', code: 'FR'}, 
    {name: 'French Guiana', code: 'GF'}, 
    {name: 'French Polynesia', code: 'PF'}, 
    {name: 'French Southern Territories', code: 'TF'}, 
    {name: 'Gabon', code: 'GA'}, 
    {name: 'Gambia', code: 'GM'}, 
    {name: 'Georgia', code: 'GE'}, 
    {name: 'Germany', code: 'DE'}, 
    {name: 'Ghana', code: 'GH'}, 
    {name: 'Gibraltar', code: 'GI'}, 
    {name: 'Greece', code: 'GR'}, 
    {name: 'Greenland', code: 'GL'}, 
    {name: 'Grenada', code: 'GD'}, 
    {name: 'Guadeloupe', code: 'GP'}, 
    {name: 'Guam', code: 'GU'}, 
    {name: 'Guatemala', code: 'GT'}, 
    {name: 'Guernsey', code: 'GG'}, 
    {name: 'Guinea', code: 'GN'}, 
    {name: 'Guinea-Bissau', code: 'GW'}, 
    {name: 'Guyana', code: 'GY'}, 
    {name: 'Haiti', code: 'HT'}, 
    {name: 'Heard Island and Mcdonald Islands', code: 'HM'}, 
    {name: 'Holy See (Vatican City State)', code: 'VA'}, 
    {name: 'Honduras', code: 'HN'}, 
    {name: 'Hong Kong', code: 'HK'}, 
    {name: 'Hungary', code: 'HU'}, 
    {name: 'Iceland', code: 'IS'}, 
    {name: 'India', code: 'IN'}, 
    {name: 'Indonesia', code: 'ID'}, 
    {name: 'Iran, Islamic Republic Of', code: 'IR'}, 
    {name: 'Iraq', code: 'IQ'}, 
    {name: 'Ireland', code: 'IE'}, 
    {name: 'Isle of Man', code: 'IM'}, 
    {name: 'Israel', code: 'IL'}, 
    {name: 'Italy', code: 'IT'}, 
    {name: 'Jamaica', code: 'JM'}, 
    {name: 'Japan', code: 'JP'}, 
    {name: 'Jersey', code: 'JE'}, 
    {name: 'Jordan', code: 'JO'}, 
    {name: 'Kazakhstan', code: 'KZ'}, 
    {name: 'Kenya', code: 'KE'}, 
    {name: 'Kiribati', code: 'KI'}, 
    {name: 'Korea, Democratic People\'S Republic of', code: 'KP'}, 
    {name: 'Korea, Republic of', code: 'KR'}, 
    {name: 'Kuwait', code: 'KW'}, 
    {name: 'Kyrgyzstan', code: 'KG'}, 
    {name: 'Lao People\'S Democratic Republic', code: 'LA'}, 
    {name: 'Latvia', code: 'LV'}, 
    {name: 'Lebanon', code: 'LB'}, 
    {name: 'Lesotho', code: 'LS'}, 
    {name: 'Liberia', code: 'LR'}, 
    {name: 'Libyan Arab Jamahiriya', code: 'LY'}, 
    {name: 'Liechtenstein', code: 'LI'}, 
    {name: 'Lithuania', code: 'LT'}, 
    {name: 'Luxembourg', code: 'LU'}, 
    {name: 'Macao', code: 'MO'}, 
    {name: 'Macedonia, The Former Yugoslav Republic of', code: 'MK'}, 
    {name: 'Madagascar', code: 'MG'}, 
    {name: 'Malawi', code: 'MW'}, 
    {name: 'Malaysia', code: 'MY'}, 
    {name: 'Maldives', code: 'MV'}, 
    {name: 'Mali', code: 'ML'}, 
    {name: 'Malta', code: 'MT'}, 
    {name: 'Marshall Islands', code: 'MH'}, 
    {name: 'Martinique', code: 'MQ'}, 
    {name: 'Mauritania', code: 'MR'}, 
    {name: 'Mauritius', code: 'MU'}, 
    {name: 'Mayotte', code: 'YT'}, 
    {name: 'Mexico', code: 'MX'}, 
    {name: 'Micronesia, Federated States of', code: 'FM'}, 
    {name: 'Moldova, Republic of', code: 'MD'}, 
    {name: 'Monaco', code: 'MC'}, 
    {name: 'Mongolia', code: 'MN'}, 
    {name: 'Montserrat', code: 'MS'}, 
    {name: 'Morocco', code: 'MA'}, 
    {name: 'Mozambique', code: 'MZ'}, 
    {name: 'Myanmar', code: 'MM'}, 
    {name: 'Namibia', code: 'NA'}, 
    {name: 'Nauru', code: 'NR'}, 
    {name: 'Nepal', code: 'NP'}, 
    {name: 'Netherlands', code: 'NL'}, 
    {name: 'Netherlands Antilles', code: 'AN'}, 
    {name: 'New Caledonia', code: 'NC'}, 
    {name: 'New Zealand', code: 'NZ'}, 
    {name: 'Nicaragua', code: 'NI'}, 
    {name: 'Niger', code: 'NE'}, 
    {name: 'Nigeria', code: 'NG'}, 
    {name: 'Niue', code: 'NU'}, 
    {name: 'Norfolk Island', code: 'NF'}, 
    {name: 'Northern Mariana Islands', code: 'MP'}, 
    {name: 'Norway', code: 'NO'}, 
    {name: 'Oman', code: 'OM'}, 
    {name: 'Pakistan', code: 'PK'}, 
    {name: 'Palau', code: 'PW'}, 
    {name: 'Palestinian Territory, Occupied', code: 'PS'}, 
    {name: 'Panama', code: 'PA'}, 
    {name: 'Papua New Guinea', code: 'PG'}, 
    {name: 'Paraguay', code: 'PY'}, 
    {name: 'Peru', code: 'PE'}, 
    {name: 'Philippines', code: 'PH'}, 
    {name: 'Pitcairn', code: 'PN'}, 
    {name: 'Poland', code: 'PL'}, 
    {name: 'Portugal', code: 'PT'}, 
    {name: 'Puerto Rico', code: 'PR'}, 
    {name: 'Qatar', code: 'QA'}, 
    {name: 'Reunion', code: 'RE'}, 
    {name: 'Romania', code: 'RO'}, 
    {name: 'Russian Federation', code: 'RU'}, 
    {name: 'RWANDA', code: 'RW'}, 
    {name: 'Saint Helena', code: 'SH'}, 
    {name: 'Saint Kitts and Nevis', code: 'KN'}, 
    {name: 'Saint Lucia', code: 'LC'}, 
    {name: 'Saint Pierre and Miquelon', code: 'PM'}, 
    {name: 'Saint Vincent and the Grenadines', code: 'VC'}, 
    {name: 'Samoa', code: 'WS'}, 
    {name: 'San Marino', code: 'SM'}, 
    {name: 'Sao Tome and Principe', code: 'ST'}, 
    {name: 'Saudi Arabia', code: 'SA'}, 
    {name: 'Senegal', code: 'SN'}, 
    {name: 'Serbia and Montenegro', code: 'CS'}, 
    {name: 'Seychelles', code: 'SC'}, 
    {name: 'Sierra Leone', code: 'SL'}, 
    {name: 'Singapore', code: 'SG'}, 
    {name: 'Slovakia', code: 'SK'}, 
    {name: 'Slovenia', code: 'SI'}, 
    {name: 'Solomon Islands', code: 'SB'}, 
    {name: 'Somalia', code: 'SO'}, 
    {name: 'South Africa', code: 'ZA'}, 
    {name: 'South Georgia and the South Sandwich Islands', code: 'GS'}, 
    {name: 'Spain', code: 'ES'}, 
    {name: 'Sri Lanka', code: 'LK'}, 
    {name: 'Sudan', code: 'SD'}, 
    {name: 'Suriname', code: 'SR'}, 
    {name: 'Svalbard and Jan Mayen', code: 'SJ'}, 
    {name: 'Swaziland', code: 'SZ'}, 
    {name: 'Sweden', code: 'SE'}, 
    {name: 'Switzerland', code: 'CH'}, 
    {name: 'Syrian Arab Republic', code: 'SY'}, 
    {name: 'Taiwan, Province of China', code: 'TW'}, 
    {name: 'Tajikistan', code: 'TJ'}, 
    {name: 'Tanzania, United Republic of', code: 'TZ'}, 
    {name: 'Thailand', code: 'TH'}, 
    {name: 'Timor-Leste', code: 'TL'}, 
    {name: 'Togo', code: 'TG'}, 
    {name: 'Tokelau', code: 'TK'}, 
    {name: 'Tonga', code: 'TO'}, 
    {name: 'Trinidad and Tobago', code: 'TT'}, 
    {name: 'Tunisia', code: 'TN'}, 
    {name: 'Turkey', code: 'TR'}, 
    {name: 'Turkmenistan', code: 'TM'}, 
    {name: 'Turks and Caicos Islands', code: 'TC'}, 
    {name: 'Tuvalu', code: 'TV'}, 
    {name: 'Uganda', code: 'UG'}, 
    {name: 'Ukraine', code: 'UA'}, 
    {name: 'United Arab Emirates', code: 'AE'}, 
    {name: 'United Kingdom', code: 'GB'}, 
    {name: 'United States', code: 'US'}, 
    {name: 'United States Minor Outlying Islands', code: 'UM'}, 
    {name: 'Uruguay', code: 'UY'}, 
    {name: 'Uzbekistan', code: 'UZ'}, 
    {name: 'Vanuatu', code: 'VU'}, 
    {name: 'Venezuela', code: 'VE'}, 
    {name: 'Viet Nam', code: 'VN'}, 
    {name: 'Virgin Islands, British', code: 'VG'}, 
    {name: 'Virgin Islands, U.S.', code: 'VI'}, 
    {name: 'Wallis and Futuna', code: 'WF'}, 
    {name: 'Western Sahara', code: 'EH'}, 
    {name: 'Yemen', code: 'YE'}, 
    {name: 'Zambia', code: 'ZM'}, 
    {name: 'Zimbabwe', code: 'ZW'} 
  ];

// fetching the current weather data as well as the houtly forecast data
const searchButton = document.querySelector(".search-button");
const searchTemperature = ()=>{
    const city = searchInput.value;
    // fetching the current weather data
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    fetch(url)
    .then(res => 
      res.json())
    .then((data)=>{
        displayTemp(data);
    })
    .catch((err)=>{
        tempUpdate.innerHTML = `city not available`;
    })  
    // fetching the data hourly forecast
    let forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;
    fetch(forecastURL)
    .then(res=>res.json())
    .then((data)=>{
        console.log(data);
        getDailyForecast(data.list);
        getHourlyForecast(data.list);
    })
    .catch((err)=>{
      console.log(err.message);
        document.querySelector("#hourlyForecastDetails").innerHTML = `city not available`;
    }) ;
    searchInput.value = "";
}

// get hourly forecast
const getHourlyForecast = (hourlyData)=>{
  // console.log(hourlyData);
  const next24Hours = hourlyData.slice(0,10);
  // console.log(next24Hours);
  
  var clutter = "";
  next24Hours.forEach((item)=>{
    const dateTime = new Date(item.dt * 1000);
    const hour = dateTime.getHours().toString().padStart(2,"0");
    const temperature = Math.floor(item.main.temp,0);
    const iconCode = item.weather[0].icon;
    const iconURL = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    clutter+=`<div class="hour-details">
                        <h4>${hour}:00</h4>
                        <img src="${iconURL}" alt="" class="hour-icon">
                        <h4>${temperature}°C</h4>
                    </div>`;
  })
  hourlyForecastDetails.innerHTML = clutter;
}

const getIcon = (iconId)=>{
  if(iconId>=200 && iconId<=232){
    // Thunderstorm
    return `https://openweathermap.org/img/wn/11d@2x.png`;
  }else if(iconId>=300 && iconId<=321){
    // Drizzle
    return `https://openweathermap.org/img/wn/09d@2x.png`;
  }else if(iconId>=500 && iconId<=531){
    // Rain
    return `https://openweathermap.org/img/wn/10d@2x.png`;
  }else if(iconId>=600 && iconId<=622){
    // snow
    return `https://openweathermap.org/img/wn/13d@2x.png`;
  }else if(iconId>=701 && iconId<=781){
    // atmosphere
    return `https://openweathermap.org/img/wn/50d@2x.png`;
  }else if(iconId===800){
    // clear
    return `https://openweathermap.org/img/wn/01d@2x.png`;
  }else if(iconId>=801 && iconId<=804){
    // clouds
    return `https://openweathermap.org/img/wn/03d@2x.png`
  }
}

const main = document.querySelector("#main");

const setBackground = (iconId)=>{
  if(iconId>=200 && iconId<=232){
    // Thunderstorm
    let url = 'https://images.unsplash.com/photo-1574781481375-74a09eba71e1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
    main.style.backgroundImage = `url(${url})`;
  }else if(iconId>=300 && iconId<=321){
    // Drizzle
    let url = 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1951&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
    main.style.backgroundImage = `url(${url})`;
  }else if(iconId>=500 && iconId<=531){
    // Rain
    let url = 'https://images.unsplash.com/photo-1517964101322-a4cfaaf56e5b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjR8fHJhaW58ZW58MHx8MHx8fDA%3D';
    main.style.backgroundImage = `url(${url})`;
  }else if(iconId>=600 && iconId<=622){
    // snow
    let url = 'https://images.unsplash.com/photo-1483664852095-d6cc6870702d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
    main.style.backgroundImage = `url(${url})`;
  }else if(iconId>=701 && iconId<=781){
    // atmosphere
    let url = 'https://images.unsplash.com/photo-1453483154623-e9a16e3125b2?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
    main.style.backgroundImage = `url(${url})`;
  }else if(iconId===800){
    // clear
    let url = 'https://images.unsplash.com/photo-1486608766848-9b9fe0c37b9d?q=80&w=1973&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
    main.style.backgroundImage = `url(${url})`;
  }else if(iconId>=801 && iconId<=804){
    // clouds
    let url = 'https://images.unsplash.com/photo-1443694910004-3567042689f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fGNsb3VkZHklMjBza3l8ZW58MHx8MHx8fDA%3D';
    main.style.backgroundImage = `url(${url})`;
  }
}

// get 5-day forecast
const getDailyForecast = (dailyData)=>{
  const dailyWeather = {};
  dailyData.forEach((entry)=>{
      const date = new Date(entry.dt * 1000).toISOString().split('T')[0];
      // console.log(entry.weather[0]);
      if(!dailyWeather[date]){
        dailyWeather[date] = {tempSum:0,count:0,windSum:0,idSum:0};
      }
      dailyWeather[date].tempSum += entry.main.temp;
      dailyWeather[date].windSum += entry.wind.speed;
      dailyWeather[date].idSum += entry.weather[0].id;
      dailyWeather[date].count++; 
  })
  // console.log(dailyWeather);
  let weatherSummary = [];
  let clutter = "";
  for(date in dailyWeather){
    let avgTemp = Math.floor(dailyWeather[date].tempSum / dailyWeather[date].count);
    let avgWind = Math.floor(dailyWeather[date].windSum / dailyWeather[date].count);
    let avgId = Math.floor(dailyWeather[date].idSum / dailyWeather[date].count);
    let iconURL = getIcon(avgId);
    let obj = {
      date:date,
      avgTemp:avgTemp,
      avgWind:avgWind,
      avgId:avgId
    };
    clutter+=`<div class="day-card">
                            <h3>${obj.date}</h3>
                            <img src=${iconURL} alt="">
                            <h4>Temp: ${obj.avgTemp}°C</h4>
                            <h4>Wind: ${obj.avgWind} m/s</h4>
                        </div>`
    // weatherSummary.push(obj);
  }
  document.querySelector("#days").innerHTML = clutter;
  // console.log(weatherSummary);
}



const temperatureConversion = (temp)=>{
    // convert to celcius to fahreinheit and vice versa
    fahrenheit.addEventListener("click",()=>{
        const f = Math.floor((temp*(9/5) + 32),0);
        temperature.innerHTML = `${f}°`;
        fahrenheit.classList.add("selected");
        if(celcius.classList.contains("selected")){
            celcius.classList.remove("selected");
        }
    })
    // convert to fahreinheit to celcius and vice versa
    celcius.addEventListener("click",()=>{
        const c = temp;
        temperature.innerHTML = `${c}°`;
        celcius.classList.add("selected");
        if(fahrenheit.classList.contains("selected")){
            fahrenheit.classList.remove("selected");
        }
    })
}

changeLocation.addEventListener("click",()=>{
    searchInput.focus();
})

// formatting the time of sunrise and sunset
const timeCalculation = (sunriseAPI,sunsetAPI)=>{
    //convert seconds to milliseconds
    const sunriseDate = new Date(sunriseAPI * 1000);  
    const sunsetDate = new Date(sunsetAPI * 1000); 
    // Format to HH:MM AM/PM using toLocalTimeString
    const sunriseTime = sunriseDate.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
    const sunsetTime = sunsetDate.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
    Sunrise.innerHTML = `${sunriseTime}`;
    Sunset.innerHTML = `${sunsetTime}`;
}

// fetchng the current location
const getLocationTime = (timestamp)=>{
  const date = new Date(timestamp*1000);
  // Extract time in 12-hour format 
  const timeOptions = {hour:'2-digit',minute:'2-digit',hour12:true};
  const time = new Intl.DateTimeFormat('en-US',timeOptions).format(date);
  // const extract day
  const dayOptions = {weekday:'long'};
  const day = new Intl.DateTimeFormat('en-US',dayOptions).format(date);
  // Extract date
  const dateOptions = {day:'2-digit',month:'short',year:'numeric'};
  const formattedDate = new Intl.DateTimeFormat('en-US',dateOptions).format(date);
  // console.log("Time:", time);
  // console.log("Day:", day);
  // console.log("Date:", formattedDate);
  timeFormat.innerHTML = `${time}`;
  dateFormat.innerHTML = `${formattedDate}<br>${day}`;
}


// Display the current temperature
const displayTemp = (temp)=>{
    // console.log(temp);
      const c = Math.floor(temp.main.temp,0);
      temperature.innerHTML = `${c}°`;
      celcius.classList.add("selected");
      celfer.addEventListener("click",temperatureConversion(c));
      wt.innerHTML = temp.weather[0].main;
      cityName.innerHTML = temp.name;
      let countryIndex = countrydetails.findIndex((country)=>{
          return country.code === temp.sys.country;
      })
      const url = `https://openweathermap.org/img/wn/${temp.weather[0].icon}@2x.png`;
      // setBackground(temp.weather[0].id);
      wtIcon.src = url;
      countryCode.innerHTML = `${countrydetails[countryIndex].name}`;
      Humidity.innerHTML = `${temp.main.humidity}%`;
      Visibility.innerHTML = `${Math.floor(temp.visibility/1000,0)} km`;
      Pressure.innerHTML = `${temp.main.pressure} mb`;
      wind.innerHTML = `${temp.wind.speed} m/s`;
      minTemp.innerHTML = `${Math.floor(temp.main.temp_min,0)}°C`;
      maxTemp.innerHTML = `${Math.floor(temp.main.temp_max,0)}°C`;
      feel.innerHTML = `${Math.floor(temp.main.feels_like)}°C`;
      timeCalculation(temp.sys.sunrise,temp.sys.sunset);
      getLocationTime(temp.dt);
    
}

// when the dom is loaded, the weather of current system location will be shown
document.addEventListener("DOMContentLoaded",()=>{
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            let url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
            fetch(url)
            .then((res)=> res.json())
            .then((data)=>{
                displayTemp(data);
            })


            let forecastURL = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
            fetch(forecastURL)
            .then(res=>res.json())
            .then((data)=>{
            // console.log(data);
            getDailyForecast(data.list);
            getHourlyForecast(data.list);
          })
    .catch((err)=>{
      console.log(err.message);
        document.querySelector("#hourlyForecastDetails").innerHTML = `city not available`;
    })

          },
          (error) => {
            console.error("Error fetching location:", error.message);
          }
        );
      } else {
        console.error("Geolocation is not supported by this browser.");
      }
      
})
searchButton.addEventListener("click",searchTemperature);

// different Forecast
const forecast = document.querySelector("#forecast");
forecast.addEventListener("click",(e)=>{
  if(e.target.innerHTML==="Today's Forecast"){
    // e.target.style.color = "white";
    document.querySelector("#todaysForecastDetails").style.display = "flex";
    hourlyForecastDetails.style.display = "none";
    document.querySelector("#dailyForecastDetails").style.display = "none";
  }
  if(e.target.innerHTML==="Hourly Forecast"){
    // e.target.style.color = "white";
    hourlyForecastDetails.style.display = "flex";
    document.querySelector("#todaysForecastDetails").style.display = "none";
    document.querySelector("#dailyForecastDetails").style.display = "none";
  }
  if(e.target.innerHTML==="Daily Forecast"){
    document.querySelector("#dailyForecastDetails").style.display = "flex";
    document.querySelector("#todaysForecastDetails").style.display = "none";
    hourlyForecastDetails.style.display = "none";
  }
})

// let url = 
