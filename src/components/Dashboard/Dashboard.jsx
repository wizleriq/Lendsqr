import React, { useState } from 'react'
import '../Dashboard/dashboard.scss'
import Cards from '../Cards/Cards.jsx'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';
import { faBell } from '@fortawesome/free-solid-svg-icons';
import Lady2 from '../img/Lady2.jpeg'
import { faUsers } from '@fortawesome/free-solid-svg-icons';
import { faUserGroup } from '@fortawesome/free-solid-svg-icons';
import { faCoins } from '@fortawesome/free-solid-svg-icons';
import { faReceipt } from '@fortawesome/free-solid-svg-icons';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Api from '../api/Api.jsx';
import Login from '../Login/Login.jsx';
import Sidebar from '../Sidebar/Sidebar.jsx';


const Dashboard = () => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1
    }
  };

  return (
    <div className='dashboard'>
      <div className='style'>
        <div className='space'>
          <input type="text" placeholder='search for anything' className='write'/>
          <FontAwesomeIcon icon={faMagnifyingGlass} className='icon' />
        </div>

        <div className='new'>
          <h4 className='docs'>Docs</h4>
          <FontAwesomeIcon icon={faBell} className='bell' />
          <img src={Lady2} alt="" className='img' />
          <h4 className='name'>Adedeji</h4>
          <FontAwesomeIcon icon={faCaretDown} className='arrow' />
        </div>
      </div>
      <div className='users'>
        
      <h1 className=' text-green-900 font-bold text-2xl mb-4 ml-3 mt-5'>Users</h1>
      <div className='card'>
        <div className=' h-36 bg-white lg:w-56  '> 
        <div className='m-5 flex flex-col items-center lg:items-start text-center lg:m-5'>
          <FontAwesomeIcon icon={faUserGroup} className=' bg-customPurple text-customTwo px-2 py-2 mt-5  rounded-full' />
        <h3 className='mt-2 '>Users</h3>
        <h4 className='mt-4 mb-4'>2,234</h4>
          </div>
        
        </div>
        <div className=' h-36 bg-white lg:w-56'>
        <div className='m-5 flex flex-col items-center lg:items-start text-center lg:m-5'>
          <FontAwesomeIcon icon={faUsers} className=' bg-customPurple text-customTwo px-2 py-2 mt-5 rounded-full' />
          <h3 className='mt-2'>Active Users</h3>
          <h4 className='mt-4 mb-4'>2,234</h4>
          </div>
        </div>
        <div className=' h-36 bg-white lg:w-56'>
        <div className='m-5 flex flex-col items-center lg:items-start text-center lg:m-5'>
          <FontAwesomeIcon icon={faReceipt}  className=' bg-customPurple text-customTwo px-2 py-2 mt-5 rounded-full' />
          <h3 className='mt-2'>Users With Loans</h3>
        <h4 className='mt-4 mb-4'>12,234</h4>
          </div>
        </div>
        <div className=' h-36 bg-white lg:w-56'>
        <div className='m-5 flex flex-col items-center lg:items-start text-center lg:m-5'>
          <FontAwesomeIcon icon={faCoins} className=' bg-customPurple text-customTwo px-2 py-2 mt-5 rounded-full' />
          <h3 className='mt-2'>Users with savings</h3>
          <h4 className='mt-4 mb-4'>102,234</h4>
        </div>
          </div>
        </div>
      </div>
      <Api />
    </div>
  )
}

export default Dashboard
