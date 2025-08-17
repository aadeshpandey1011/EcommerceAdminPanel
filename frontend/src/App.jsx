// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


// import { Routes, Route, Link } from "react-router-dom";
// import RegisterPage from "./pages/RegisterPage";
// import LoginPage from "./pages/LoginPage";
// import DashboardPage from "./pages/DashboardPage";
// import ProductPage from "./pages/ProductPage";
// import HomePage from "./pages/HomePage";

// const App = () => {
//   return (
//     <Routes>
//       <Route
//         path="/"
//         element={
//           <div style={{ textAlign: "center", marginTop: "40px" }}>
//             <h2>Welcome Admin 🚀</h2>
//             <Link to="/register">
//               <button style={{ margin: "10px", padding: "10px 20px" }}>Register</button>
//             </Link>
//             <Link to="/login">
//               <button style={{ margin: "10px", padding: "10px 20px" }}>Login</button>
//             </Link>
//           </div>
//         }
//       />
//       <Route path="/" element={<HomePage />} />
//       <Route path="/register" element={<RegisterPage />} />
//       <Route path="/login" element={<LoginPage />} />
//       <Route path="/dashboard" element={<DashboardPage />} />
//       <Route path="/products" element={<ProductPage />} /> 

//     </Routes>
//   );
// };

// export default App;








import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProductPage from "./pages/ProductPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/products" element={<ProductPage />} />
    </Routes>
  );
};

export default App;



