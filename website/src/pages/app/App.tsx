import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Home from '../../pages/home/Home.tsx'
import './app.scss';
import Journey from '../../components/Journey/Journey.tsx';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path ="/Journey" element={<Journey />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App