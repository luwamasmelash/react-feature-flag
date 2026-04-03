import { useState } from "react";
import MenuList from "./menu-list";
import {FaMinus, FaPlus} from "react-icons/fa";

export default function MenuItem({item}){
    const[displayCurrentChildren, setDisplayCurrentChildren] = useState({});
    
    function handleToggleChidren(getCurrentLabel){
        setDisplayCurrentChildren({
            ...displayCurrentChildren,
            [getCurrentLabel] : !displayCurrentChildren[getCurrentLabel],
        });
    }
    console.log(displayCurrentChildren);
  
    return <li >
       <div className="menu-item">
         <p>{item.label}</p>
         {
            item && item.children && item.children.length?
            <span onClick={() => handleToggleChidren(item.label)}>
                {
                    displayCurrentChildren[item.label] ? <FaMinus color="#ffff" size={25}/> : <FaPlus color="#ffff" />
                }
            </span> :null
         }
       </div>
     
        {
            item && item.children && item.children.length > 0 && displayCurrentChildren[item.label] ? 
            (<MenuList list={item.children}/>):null
        }
       
    </li>
}