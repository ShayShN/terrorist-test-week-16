import { useState } from 'react'
import './App.css'
import Header from './Header.jsx'
import ProfileCard from './Profile.jsx'
import Nav from './Nav.jsx'
import data from './data.json'
import SearchInput from './NavigationSearch.jsx'





function App() {
  const [terrorists, setTerrorist] = useState(data);

  const searchUserInput = (e) => {
    setTerrorist(data.filter(terrorist => terrorist.name.includes(e.target.value) || terrorist.attacksCount === Number(e.target.value) || terrorist.status.includes(e.target.value)))
  }

  const searchUserBtn = () => {
    const maxAttack = 30
    setTerrorist(data.filter(terrorist => terrorist.status.includes("active") && terrorist.attacksCount === maxAttack && terrorist.imageUrl))
  }


  return (
    <div className='flex flex-col  bg-cyan-50'>
      <Header></Header>
      <Nav></Nav>
      <SearchInput input1={searchUserInput} input2={searchUserInput} input3={searchUserInput} btn1={searchUserBtn}></SearchInput>
      {terrorists.map(person => (
        <ProfileCard person={person} ></ProfileCard>
      ))
      }

    </div>
  )
}

export default App
