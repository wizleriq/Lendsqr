import React from 'react'
import next from '../next/next.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleLeft } from '@fortawesome/free-solid-svg-icons'
import { faAngleRight } from '@fortawesome/free-solid-svg-icons'
import { faAngleDown } from '@fortawesome/free-solid-svg-icons'

const Next = () => {
  return (
    <div>
      <div className='next'>
        <div className='pagination'>
          <p className='show'>Showing</p>
          <p className='number'>100<FontAwesomeIcon icon={faAngleDown} className='down' /></p>
          <p className='count'>out of 100</p>
        </div>
        <div className='page'>
        <FontAwesomeIcon icon={faAngleLeft} className='left' />
          <p className='one'>1</p>
          <p className='one'>2</p>
          <p className='one'>3</p>
          <p className='one'>...</p>
          <p className='one'>15</p>
          <p>16</p>
          <FontAwesomeIcon icon={faAngleRight} className='right' />
          
        </div>
      </div>  
    </div>
  )
}

export default Next
