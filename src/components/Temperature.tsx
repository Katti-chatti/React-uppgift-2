import { useState } from "react";

//Temperatur komponent med en liten style för att ha mellanrum mellan knapparna
function Temperature() {
    const [temp, setTemp] = useState (20);
    return (
<div>
    <h2>Temperature: {temp}°C</h2>
    <button onClick={() => setTemp(temp + 1)} style={{marginRight: "10px"}}>Increase</button> 
    <button onClick={() => setTemp(temp -1)}>Decrease</button>
    {temp > 25 && <p>It's getting hot!🔥</p>}
    {temp < 10 && <p>It's cold!❄️</p>}
</div>
)
};

export default Temperature;