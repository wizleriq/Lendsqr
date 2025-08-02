
import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import { Routes, Route, Outlet, useLocation } from 'react-router-dom';
import Userdetails from './components/Userdetails/Userdetails';
import Login from './components/Login/Login';
import Signin from './components/Signin/Signin';

function App() {
  const location = useLocation();
  const hideSidebar = location.pathname === "/login";

  return ( 
    <section className="">
      <div className="App">
        {/* ✅ Show Sidebar only when not on login page */}
        {!hideSidebar && <Sidebar />}

        <Routes>
          <Route path="/userdetails" element={<Userdetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/" element={<Dashboard />}>
            <Route index element={<Outlet />} />
          </Route>
        </Routes>
      </div>
    </section>
  );
}

export default App;




// import './App.css';
// import Sidebar from './components/Sidebar/Sidebar';
// import Dashboard from './components/Dashboard/Dashboard';
// import { Routes, Route, Outlet } from 'react-router-dom';  // Import Outlet
// import Userdetails from './components/Userdetails/Userdetails';
// import Login from './components/Login/Login';
// import Signin from './components/Signin/Signin'
// import { useLocation } from "react-router-dom";

// function App() {
//   const location = useLocation();
//   const hideSidebar = location.pathname === "/login"
//   return ( 
//     <section className="">
//     {/* // <section className="lg:w-full lg:h-[585px] lg:bg-[#fafafae7] justify-between flex flex-col"> */}
//       {/* <div className="flex flex-1"> */}
//         {!hideSidebar }
//     <div className="App">
//       {/* <div className='Content'> */}
//         <Sidebar />
//         <Routes>
//           <Route path="/userdetails" element={<Userdetails />} />
//           <Route path="/login" element={<Login/>} />
//           <Route path="/signin" element={<Signin/>} />
//           {/* <Route path="/sign" element={<Sign/>} /> */}
//           {/* Default route for Home */}
//           {/* <Route path="/" element={<Home />} /> */}
//           <Route path="/" element={<Dashboard />}>
//             <Route index element={<Outlet />} />
//           </Route>
//         </Routes>
//       {/* </div> */}
//     </div>
//     </section>
//   );
// }

// export default App;


