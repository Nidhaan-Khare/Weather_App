import { use, useState } from 'react';
import InfoBox from './InfoBox';
import SearchBox from './SearchBox';

export default function WeatherApp(){

    let[weatherInfo, setWeatherInfo] = useState({
            city: "Delhi",
            temp: 25.05,
            tempMin: 25.05,
            tempMax: 25.05,
            humidity: 47,
            feelsLike: 24.84,
            weather: "haze",
        });

    let updateInfo=(result)=>{
        setWeatherInfo(result);
    };
    
    return (
        <div style={{textAlign: "center"}}>
            <h2>
                <h2>Weather App By Nidhaan</h2>
                <SearchBox updateInfo={updateInfo}/>
                <InfoBox info={weatherInfo}/>
            </h2>
        </div>
    )
}