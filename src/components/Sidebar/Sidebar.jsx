import React, { useState } from 'react'
import '../Sidebar/sidebar.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router-dom';
import { faHome } from '@fortawesome/free-solid-svg-icons'
import { faUsers } from '@fortawesome/free-solid-svg-icons'
import { faUserGroup } from '@fortawesome/free-solid-svg-icons'
import { faSackDollar } from '@fortawesome/free-solid-svg-icons'
import { faHandshake } from '@fortawesome/free-solid-svg-icons'
import { faPiggyBank } from '@fortawesome/free-solid-svg-icons'
import { faHandHoldingDollar } from '@fortawesome/free-solid-svg-icons'
import { faUserCheck } from '@fortawesome/free-solid-svg-icons'
import { faUserXmark } from '@fortawesome/free-solid-svg-icons'
import { faBuildingColumns } from '@fortawesome/free-solid-svg-icons'
import { faCoins } from '@fortawesome/free-solid-svg-icons'
import { faBriefcase } from '@fortawesome/free-solid-svg-icons'
import { faTentArrowLeftRight } from '@fortawesome/free-solid-svg-icons'
import { faFan } from '@fortawesome/free-solid-svg-icons'
import { faUserGear } from '@fortawesome/free-solid-svg-icons'
import { faScroll } from '@fortawesome/free-solid-svg-icons'
import { faChartColumn } from '@fortawesome/free-solid-svg-icons'
import { faSliders } from '@fortawesome/free-solid-svg-icons'
import { faMoneyCheckDollar } from '@fortawesome/free-solid-svg-icons'
import { faClipboardList } from '@fortawesome/free-solid-svg-icons'
import Lendsqr from '../img/Lendsqr.png'
import { faBars } from '@fortawesome/free-solid-svg-icons';

const Sidebar = () => {
  const [expanded, setExpanded] = useState(true);

  // const toggleSidebar =()=>{
  //   setSidebar(!setSidebar);
  // };
  

  return (
    <div className='sidebar' style={expanded? {left:'-50%'} : {left:'0%'}} >
       <FontAwesomeIcon icon={faBars}  style={expanded? {left:'7%'} : {left:'8%'}} onClick={() => setExpanded(!expanded)} className={`bars ${expanded ? 'hidden-lg' : ''}`}/>
      <div className=''>
     
         <Link to="/login"><img src={Lendsqr} alt="" className='Lendsqr' /></Link> 
        <h3  className='switch'><FontAwesomeIcon icon={faBriefcase} /> Switch  Organization</h3>
        <Link to='/' className='link-no-underline'><h2 className='dash'><FontAwesomeIcon icon={faHome}className='home' /> Dashboard</h2></Link>
        
        <div>
          <h3 className='customer'>Customer</h3>
          <Link to='/userdetails' className='link-no-underline'><h4 className='use'><FontAwesomeIcon icon={faUserGroup} className='user' />Users</h4></Link>
          <h4><FontAwesomeIcon icon={faUsers} className='user'/>Guarantors</h4>
          <h4><FontAwesomeIcon icon={faSackDollar}className='user' />Loans</h4>
          <h4><FontAwesomeIcon icon={faHandshake} className='user' />Decision Models</h4>
          <h4><FontAwesomeIcon icon={faPiggyBank} className='user'/>Savings</h4>
          <h4><FontAwesomeIcon icon={faHandHoldingDollar} className='user' />Loan Request</h4>
          <h4><FontAwesomeIcon icon={faUserCheck}className='user' />Watch List</h4>
          <h4><FontAwesomeIcon icon={faUserXmark} className='user' />Karma</h4>
        </div>
        
        <div>
          <h3 className='business'>Business</h3>
          <h4><FontAwesomeIcon icon={faBriefcase} className='user' />Organization</h4>
          <h4><FontAwesomeIcon icon={faHandHoldingDollar} className='user' />Loan Products</h4>
          <h4><FontAwesomeIcon icon={faBuildingColumns} className='user' />Savings Product</h4>
          <h4><FontAwesomeIcon icon={faCoins} className='user' />Fees and Charges</h4>
          <h4><FontAwesomeIcon icon={faTentArrowLeftRight} className='user' />Transcations</h4>
          <h4><FontAwesomeIcon icon={faFan} className='user' />Services</h4>
          <h4><FontAwesomeIcon icon={faUserGear} className='user' />Service Amount </h4>
          <h4><FontAwesomeIcon icon={faScroll} className='user' />Settlements</h4>
          <h4><FontAwesomeIcon icon={faChartColumn} className='user' />Reports</h4>
        </div>
        <div>
          <h3 className='setting'>Settings</h3>
          <h4><FontAwesomeIcon icon={faSliders} className='user' />Preferences</h4>
          <h4><FontAwesomeIcon icon={faMoneyCheckDollar} className='user' />Fees and Pricing</h4>
          <h4><FontAwesomeIcon icon={faClipboardList} className='user' />Audith Logs</h4>
        </div>
        
        
    
        
      </div>
      

      
    </div>
  )
}

export default Sidebar
