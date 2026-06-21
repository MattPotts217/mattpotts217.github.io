import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Home from '../../pages/home/Home.tsx'
import './app.scss';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App