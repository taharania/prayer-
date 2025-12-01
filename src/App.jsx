import { useEffect, useState } from "react"
import Prayer from "./comonent/prayer"

function App() {

  const [prayerTime, setPrayerTime] = useState({})
  const [dayTime, setDayTime] = useState("")
  const [city, setCity] = useState("Cairo")


   const cities = [

        {name: "Cairo", value:"Cairo"},
        {name: "Alexandria", value:"Alexandria"},
        {name: "Giza", value:"Giza"},
        {name: "Mansoura", value:"Mansoura"},
        {name: "Aswan", value:"Aswn"},
        {name: "Luxor", value:"Luxor"}
    ]

    console.log();
    

    useEffect(() => {

    const fetchPrayerTime = async () => {
      try{
        const response = await fetch(`http://api.aladhan.com/v1/timingsByCity/14-10-2025?city=Eg&country=${city}`)
        const dataPrayer = await response.json()

        setPrayerTime(dataPrayer.data.timings)

        setDayTime(dataPrayer.data.date.gregorian.date)

       // console.log(dataPrayer.data.date.gregorian.date)

     

      }
      catch(error)    {
        console.error(error)

      }
     

    }
    fetchPrayerTime()
    },[city])
  const formatTime = (time) => {

    if(!time){

    return "00:00";
    }
    let [hours , minutes] = time.split(":").map(Number)
    const perd = hours >= 12 ? "Pm" : "Am";

    
    hours = hours  % 12 || 12;
  return `${hours}:${minutes < 10 ? 0 + minutes : minutes}${perd}`
  

  }

  

  return (
    <section>
      <div className="container">
        <div className="top-sec">
          <div className="city">
            <h3>city</h3>

            <select name="" id="" onChange={(e) => setCity(e.target.value)}>
             {cities.map((city) => (
                <option key={city.value} value={city.value} >{city.name} </option>


              ))}
            </select>

          </div>
          <div className="date">
            <h3>date</h3>
            <h4>{dayTime}</h4>

          </div>
        </div>
      <Prayer name="fajr" time={formatTime(prayerTime.Fajr)}/>
      <Prayer name="Dohr" time={formatTime(prayerTime.Dhuhr)}/>
      <Prayer name="Asr" time={formatTime(prayerTime.Asr)}/>
      <Prayer name="Magreb" time={formatTime(prayerTime.Maghrib)}/>
      <Prayer name="Ichae" time={formatTime(prayerTime.Icha)}/>

      </div>
    </section>
     
  )
}

export default App
