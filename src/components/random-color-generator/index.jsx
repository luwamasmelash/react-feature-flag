import { useEffect, useState } from "react"
import './style.css'
export default function RandomColor(){
    const [typeOfColor, setTypeOfColor] = useState("hex")
    const [color, setColor] = useState('#000000');
    
    function randomColorUtility(length){
        return Math.floor( Math.random() * length )
    }

    function handleCreateRandomHexColor(){
        const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"]
        let hexColor ="#" 
        for( let i = 0; i < 6; i++ ){
            hexColor += hex[randomColorUtility(hex.length)]
        }
       setColor(hexColor);
    }
    
    function handleCreateRandomRgbColor(){
        const r = randomColorUtility(256);
        const g = randomColorUtility(256);
        const b = randomColorUtility(256);
        setColor(`rgb(${r}, ${g}, ${b})`);
       console.log(color)
    }
    useEffect(() => {
       if(typeOfColor === 'hex') {
         handleCreateRandomHexColor();
      } else {
         handleCreateRandomRgbColor();
      }
    }, [typeOfColor]);

   return(
    <div 
     style={{
        width : "100vw",
        height : "100vh",
        background : color
     }}
    >
        <div className="color-btn">
           <button onClick={() => setTypeOfColor("hex")}>Create HEX color</button>
           <button onClick={() => setTypeOfColor("rgb")}>Create RGB color</button>
           <button onClick={typeOfColor === "hex" ? handleCreateRandomHexColor : handleCreateRandomRgbColor}>Generate random color</button>
        </div>
        <div className="name-container">
            <h3>{typeOfColor === 'hex' ? "HEX Color" : "RGB Color"}</h3>
            <h1>{color}</h1>
        </div>
    </div>
   )
}