import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios"



function App() {
  const [count, setCount] = useState(0)
  const [sayri, setsayri] = useState([])


  useEffect(() => {
    axios.get('/api/sayri')
      .then((response) => {
        setsayri(response.data)
      })
      .catch((error) => {
        console.log(error)
      })
  })



  return (
    <>
      <h1>This is Sayri website</h1>
      <h3>Sayri Count : {sayri.length}</h3>
      {
        sayri.map((sayri, index) => {
          return (
            <div key={sayri.id} >
              <h1>{sayri.title}</h1>
              <h3>{sayri.description}</h3>
            </div>
          )
        })
      }
    </>
  )
}

export default App
