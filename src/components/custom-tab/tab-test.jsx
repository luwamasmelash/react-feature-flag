import Tabs from "./tabs";
import "./style.css";
function RandomComponent(){
    return <h1>Some Random Content</h1>
}

export default function TabTest(){
    const tabs = [
        {
            label:'Tab 1',
            content: <div>This is content for tab 1</div>
        },
         {
            label:'Tab 2',
            content: <div>This is content for tab 2</div>
        },
         {
            label:'Tab 3',
            content: <RandomComponent />
        }

    ];

    function handleChange(currentTabIndex){
        console.log(currentTabIndex)
    }   

    return(
        <Tabs tabsContent={tabs} onChange={handleChange} />
    )
}