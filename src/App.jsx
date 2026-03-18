import React from 'react'
import card from './components/card'
import navebar from './components/navebar'

const App = () => {
  return (
    <div>
      <div className="card"> 
         <h1>farhan</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt architecto inventore voluptas a corporis. Molestiae libero doloremque voluptatum repudiandae deleniti.
    </p>
      </div>
     {card()}
     {navebar()}
      </div>
  )
}

export default App
