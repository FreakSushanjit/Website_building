
async function fetchWeather(city) {
    const ROOT_URL = 'https://api.openweathermap.org/data/2.5/weather';
    const api_key = "59218ccd0d01cb33ed8bea3a3b64a765";

    const url = `${ROOT_URL}?q=${city}&appid=${api_key}&units=metric`;

    const request = await fetch(url);

    const data = await request.json();

console.log(data.main.temp);
}


export default function Search(city) {
    return (
        <>
            <button className="button" id="btn" onClick={() => {
                fetchWeather(city);
            }}>Search</button>
        </>
    );
    
}