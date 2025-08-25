
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Counter from './Pages/Counter'
import Header from './Components/Header'
import Footer from './Components/Footer'
import PageFooter from './Components/PageFooter'

function App() {
  

  return (
    <>
    <Header/>
    <Routes>
      <Route path={'/'} element={<Counter/>}/>

    </Routes>
   <PageFooter/>
     
    </>
  )
}

export default App
