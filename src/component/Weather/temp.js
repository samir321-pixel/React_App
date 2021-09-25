import React, { useState, useEffect } from 'react'
import "./style.css"
import Weathercard from './weathercard'

const Temp = () => {
    const [searchValue, setSearchValue] = useState("Pune")
    const [tempInfo, setTempInfo] = useState({});

    const getWeatherInfo = async () => {
        try {
            let url = `http://api.openweathermap.org/data/2.5/weather?q=${searchValue}&units=metric&appid=621fc960532f61170f62f7573cf8e16e`
            const res = await fetch(url);
            const data = await res.json()
            console.log(data)
            const { temp, humidity, pressure } = data.main;
            const { main: weathermood } = data.weather[0]
            const { name } = data;
            const { speed } = data.wind;
            const { country, sunset } = data.sys;
            const myNewWeatherInfo = {
                temp, humidity, pressure, weathermood, name, speed, country, sunset
            };
            setTempInfo(myNewWeatherInfo);
        }
        catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getWeatherInfo();
    }, [])


    return (
        <>
            <div className='wrap'>
                <div className="search">
                    <input type="search"
                        placeholder="search..."
                        autoFocus
                        id="search"
                        className="searchTerm"
                        onChange={(e) => setSearchValue(e.target.value)}
                        value={searchValue}
                    />
                    <button className="searchButton" type="button" onClick={getWeatherInfo}>
                        Search
                    </button>
                </div>
            </div>
            {/* temp card */}
            <Weathercard tempInfo={tempInfo}/>

 
        </>
    )

}

export default Temp
