import React from 'react'
import { useState } from 'react'

function Contador() {
    const [count, setCount] = useState(0)
    function incrementar() {
        setCount(prevCount => prevCount + 1)
    }
  return (
    <div>
        <h1>Contador {count}</h1>
        <button onClick={incrementar}>Incrementar</button>
    </div>
  )
}

export default Contador