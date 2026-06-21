import { BrowserRouter, Link, Routes, Route } from 'react-router'
import './index.scss'
import App from '../home/Home.tsx';

function Home() {
  return <App />
}

function Main() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> |{" "}
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Main

