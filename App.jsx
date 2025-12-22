import './App.css'
import Search from "./Search.jsx"
import "./Search.css"

function App(){
  return(
    <>
      <header>
          <div className="temp">
              
              <button id='btn'>
              <input type="radio" name="option" id="cel" value="Celcius"/>
              <label id='cel'>Celcius</label>
              </button>
              
              <br/>

              <button id='btn'>
              <input type="radio" name="option" id="far" value="Fahrenheit"/>
              <label id="far">Fahrenheit</label>
              </button>
              
              <br/>

              <button id='btn'>
              <input type="radio" name="option" id="kel" value="Kelvin"/>
              <label id="kel">Kelvin</label> 
              </button>
                <br/>

          </div>
      </header>

    

      <main>
        <div className='name'>
          <label id="cityName">City Name</label>
            <input type="text" id='cityName'/>
        </div>

        
      </main>
      

      <Search city="Delhi"/>

    </>
  );
}

export default App