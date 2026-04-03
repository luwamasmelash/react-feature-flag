import { useContext } from "react";
import Accordian from "../accordians";
import LightDarkMode from "../light-dark-mode";
import TicTacToe from "../TickTackToe";
import TreeView from "../tree-view";
import RandomColor from "../random-color-generator";
import { FeatureFlagsContext } from "./context";
import ImageSlider from "../image-slider";
import QRCodeGenerator from "../qr-code-generator";

export default function FeatureFlag() {
    const { loading, enableFlag } = useContext(FeatureFlagsContext);

    const componentToRender = [
        { key: "showLightAndDarkMode", component: <LightDarkMode /> },
        { key: "showTicTacToeBoard", component: <TicTacToe /> },
        { key: "showRandomColorGenerator", component: <RandomColor /> },
        { key: "showAccordian", component: <Accordian /> },
        { key: "showQrCodeGenerator", component: <QRCodeGenerator /> },
        
    ];

    function checkEnabledFlag(key) {
        return enableFlag[key];
    }

    if (loading) return <h1>Loading data! Please wait...</h1>;

    return (
        <div>
            <h1>Feature Flags</h1>
            {componentToRender.map((item, index) =>
                checkEnabledFlag(item.key) ? (
                    <div key={index}>{item.component}</div>
                ) : null
            )}
        </div>
    );
}