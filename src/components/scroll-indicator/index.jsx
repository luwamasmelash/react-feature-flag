import { useEffect } from "react";
import { useState } from "react"
import "./style.css"

export default function ScrollIndicator({ url }) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [scrollPercentage, setScrollPercentage] = useState(0);
    async function fetchData(getUrl) {
        try {
            setLoading(true);
            const response = await fetch(getUrl);
            const Data = await response.json();


            if (Data && Data.products && Data.products.length > 0) {
                setData(Data.products);
                setLoading(false);
            }

        } catch (e) {
            console.log(e);
            setErrorMsg(e.message);
        }

    }

    useEffect(() => {
        fetchData(url);
    }, [url]);

    function handleScrollPercentage() {
        console.log(
            document.body.scrollTop,
            document.documentElement.scrollTop,
            document.documentElement.scrollHeight,
            document.documentElement.clientHeight
        )
        const howMuchScrolled =
            document.body.scrollTop || document.documentElement.scrollTop
        const height =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;
        setScrollPercentage((howMuchScrolled / height) * 100);
    }

    useEffect(() => {
        window.addEventListener('scroll', handleScrollPercentage)

        return () => {
            window.removeEventListener('scroll', () => { })
        }
    })
    if(errorMsg){
        return<div>Error occured! {errorMsg}</div>
    }
    if(loading){
        return<div>Loading data please wait!</div>
    }

    console.log(data, scrollPercentage);

    return (
        <div className="container">
            <div className="top-container">
                <h1>Custom Scroll Indicator</h1>
                <div className="scroll-progress-tracking-container">
                    <div
                        className="current-progress-bar"
                        style={{ width: `${scrollPercentage}%` }}
                    ></div>
                </div>
            </div>

            <div className="data-container">
                {
                    data && data.length > 0 ?
                        data.map(dataItem => <p>{dataItem.title}</p>)
                        : null
                }
            </div>
        </div>
    )
}