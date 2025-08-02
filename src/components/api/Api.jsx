import React, { useEffect, useState } from 'react';
import '../api/api.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBarsStaggered, faEllipsisVertical } from '@fortawesome/free-solid-svg-icons';
import Next from '../next/Next';


const Api = () => {
  const [data, setData] = useState(null);
  const [isFormVisible, setFormVisibility] = useState(false);

  useEffect(() => {
    // const apiUrl = "https://run.mocky.io/v3/bd1c4438-1874-4075-baab-3079ae147c14";

    // fetch(apiUrl)
    fetch("/mockData.json")
      .then(response => response.json())
      .then(data => {
        setData(data);
      })
      .catch(error => {
        console.error('Fetch Error:', error);
      });
  }, []);

  const toggleForm = () => {
    setFormVisibility(!isFormVisible);
  };

  return (
    <>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr className='tr'>
              <th className="organization-header">
                <div className="header-content" onClick={toggleForm}>
                  Organization<FontAwesomeIcon icon={faBarsStaggered} className='bar' />
                </div>

                {isFormVisible && (
                  <div className="form-container">
                    <form>
                      <label htmlFor="username" className='write'>Organization</label>
                      <input type="text" id="username" name="username" className='input' />
                      <label htmlFor="password" className='write'>Username</label>
                      <input type="text" id="username" name="username" className='input' />
                      <label htmlFor="password" className='write'>Email</label>
                      <input type="text" id="username" name="username" className='input' />
                      <label htmlFor="password" className='write'>Date</label>
                      <input type="text" id="username" name="username" className='input' />
                      <label htmlFor="password" className='write'>Phone Number</label>
                      <input type="text" id="username" name="username" className='input' />
                      <label htmlFor="password" className='write'>Status</label>
                      <input type="text" id="username" name="username" className='input' />
                      <div className='button'>  <button type="submit" className='btn'>Reset</button>

                        <button type="submit" className='btn'>Filter</button></div>

                    </form>
                  </div>
                )}
              </th>
              <th>Username<FontAwesomeIcon icon={faBarsStaggered} className='bar' /></th>
              <th>Email<FontAwesomeIcon icon={faBarsStaggered} className='bar' /></th>
              <th>Phone Number<FontAwesomeIcon icon={faBarsStaggered} className='bar' /></th>
              <th>Date Joined<FontAwesomeIcon icon={faBarsStaggered} className='bar' /></th>
              <th>Status<FontAwesomeIcon icon={faBarsStaggered} className='bar' /></th>
            </tr>
          </thead>
          <tbody className='body'>
            {data !== null ? (
              data.map((item, index) => (
                <tr key={index}>
                  <td>{item.Organization}</td>
                  <td>{item.Username}</td>
                  <td>{item.Email}</td>
                  <td>{item.Phone}</td>
                  <td>{item.Date}</td>
                  <td>{item.Status} <FontAwesomeIcon icon={faEllipsisVertical} className='vertical' /></td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">Loading data...</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Next />
    </>
  );
};

export default Api;
