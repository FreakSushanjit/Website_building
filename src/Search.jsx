import { useState } from "react";

export default function Search({ city }) {
    const [temperature, setTemperature] = useState(null);

    async function fetchWeather(cityData) {
        const ROOT_URL = 'https://api.openweathermap.org/data/2.5/weather';
        const api_key = "59218ccd0d01cb33ed8bea3a3b64a765";

        const url = `${ROOT_URL}?q=${cityData}&appid=${api_key}&units=metric`;

        try {
            const request = await fetch(url);
            const data = await request.json();

            if (data.main) {
                setTemperature(data.main.temp);
                console.log(data.main.temp);
            } else {
                console.error("City not found or API error", data);
                setTemperature(null);
            }
        } catch (error) {
            console.error("Fetch error:", error);
            setTemperature(null);
        }
    }

    return (
        <>
            <button
                className="button"
                id="btn"
                onClick={() => fetchWeather(city)}
            >
                Search
            </button>

            <div className="textBox">
                {temperature !== null ? (
                    <h1 id="TN">{city}: {temperature}°C</h1>
                ) : (
                    <h1 id="TN">Enter a valid city</h1>
                )}
            </div>
        </>
    );
}
