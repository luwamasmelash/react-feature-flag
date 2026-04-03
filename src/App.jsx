import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Accordian from './components/accordians'
import RandomColor from './components/random-color-generator'
import StarRating from './components/star-rate'
import ImageSlider from './components/image-slider'
import LightDarkMode from './components/light-dark-mode'
import LoadMoreData from './components/load-more-data'
import QRCodeGenerator from './components/qr-code-generator'
import TicTacToe from './components/TickTackToe'
import FeatureFlagGlobalState from './components/feature-flag/context'
import FeatureFlag from './components/feature-flag'
function App() {
  return (
    <>
     
      {/*<Accordian />
     
     <RandomColor />
     <StarRating noOfStars={7}/>
     <ImageSlider url={'https://picsum.photos/v2/list'} limit={10} page={1}/>
     <LightDarkMode/>
     <LoadMoreData />
     <QRCodeGenerator />
     <TicTacToe />*/}
     <FeatureFlagGlobalState>
        <FeatureFlag />
     </FeatureFlagGlobalState>
    </>
  )
}

export default App
