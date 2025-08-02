import React from 'react'
import cards from '../Cards/cards.scss'
import Card from '../Card/Card'
import Details from '../Data/Data'
const Cards = () => {
  return (
    <div className='cards'>
      {Details.map((card, id)=>{
        return(
          <div className='container'>
            <Card
            icon={card.icon}
            title={card.title}
            amount={card.amount}
            color={card.color}
            />
          </div>        
          )
      } )}
    </div>
  )
}

export default Cards
