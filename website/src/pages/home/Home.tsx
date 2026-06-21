import { useState } from 'react'
import './Home.scss'

function Home() {
  const [count, setCount] = useState(0)

  const onClick = () => {
    setCount(count + 1);
  }
  return (
    <>
      <h1>Matt Potts</h1>
    </>
  )
}

export default Home
