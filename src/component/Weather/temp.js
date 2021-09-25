import React from 'react'
import "./style.css"
const Temp = () => {
    return (
        <>
            <div className='wrap'>
                <div className="search">
                    <input type="search"
                        placeholder="search..."
                        id="search"
                        className="searchTerm">
                    </input>
                    <button className="searchButton" type="button">
                        Search
                    </button>
                </div>
            </div>
            {/* temp card */}
            <article className="widget">
                <div className="weatherIcon">
                    <i className={"wi wi-day-sunny"}></i>
                </div>

                <div className="weatherInfo">
                    <div className="temperature">
                        <span>
                            25.5&deg;
                        </span>
                    </div>
                    <div className="description">
                        <div className="weatherCondition">
                            Sunny
                        </div>
                        <div className="place">
                            Pune, India
                        </div>
                    </div>
                    <div className="date">{new Date().toLocaleString()}</div>
                </div>
            </article>
        </>
    )

}

export default Temp
