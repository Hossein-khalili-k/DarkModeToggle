import { useState ,useEffect ,useInsertionEffect} from "react"
import React from 'react'

// export default function DarkModeToggle() {
// const[darkMode , setDarkMode]=useState(false)
//    useInsertionEffect(()=>{
//     document.documentElement.setAttribute('data' ,darkMode?"dark":"light")
//    },[darkMode])

// return (
//     <div className={`fixed inset-0 flex flex-col justify-center items-center transition-colors duration-500 
//     ${darkMode ?"bg-gray-900 text-white":"bg-white text-gray-900"}`}>
//       <h1 className="text-2xl font-bold mb-8 ">DARK MODE</h1>
//     <button className={`px-6 py-3 rounded-lg  shadow-lg font-semibold transition-colors duration-300${
//            darkMode
//             ? "bg-purple-600 hover:bg-purple-800 text-white"
//             : "bg-purple-500 hover:bg-purple-700 text-gray"
//     }`}
//     onClick={
//         ()=>setDarkMode(!darkMode)
//     }
//     >   
//     {darkMode ? "lightMode☀️" :"darkMode🌙"}
//     </button>
//   <p className="mt-6 text-lg font-mono"> current mode :{darkMode?'is dark':'is light'}</p>
//     </div>
//   )
// }
// export default function DarkModeToggle() {
// const[darkMode , setDarkMode]=useState(false)
//    useInsertionEffect(()=>{
//     document.documentElement.setAttribute('data' ,darkMode?"dark":"light")
//    },[darkMode])

// return (
//   <>
//     {/* گوگل فونت Poppins */}
//       <link
//         href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;800&display=swap"
//         rel="stylesheet"
//       />
//     <div className={`fixed inset-0 flex flex-col justify-center items-center ${
//         darkMode? 
//                 "bg-gradient-to-tr  from-purple-900 via-gray-900 to-black text-white":
//                  "bg-gradient-to-tr from-purple-500 via-pink-400 to-yellow-300"
//     }animate-gradient-x`} 
//     style={{fontFamily: "'Poppins', sans-serif"}}>
   
     
//       <h1 className="text-5xl drop-shadow-lg font-extrabold mb-10 select-none  tracking-wide" >DARK MODE</h1>
   
//     <button 
//     onClick={
//         ()=>setDarkMode(!darkMode)       
//     }
// className={` px-8 py-4 rounded-full shadow-lg font-bold transform transition hover:scale-105 active-95 duration-300 bg-white bg-opacity-20 backdrop-blur-md ${
//     darkMode? 
//              "bg-purple-700 hover:bg-purple-800 shadow-purple-300":
//              "bg-purple-700 hover:bg-purple-500 shadow-purple-300"
// }
//     `}
//   style={{boxShadow:" 0 8px 32px 0 rgba(0,0,0,0.2)"}}
//   >   
//     {darkMode ? "lightMode☀️" :"darkMode🌙"}
//     </button>
//   <p className="font-mono mt-4"> current mode :{darkMode?'is dark':'is light'}</p>
//     </div>
    
//      <style>{`
//         @keyframes gradient-x {
//           0% {
//             background-position: 0% 50%;
//           }
//           50% {
//             background-position: 100% 50%;
//           }
//           100% {
//             background-position: 0% 50%;
//           }
//         }
//         .animate-gradient-x {
//           background-size: 200% 200%;
//           animation: gradient-x 15s ease infinite;
//         }
//       `}</style>
//     </>
    
    
    
    
    

//   )
// }


export default function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <>
  

      <div
        className={`fixed inset-0 flex flex-col justify-center items-center transition-colors duration-1000
          ${
            darkMode
              ? "bg-gradient-to-r from-purple-900 via-indigo-900 to-black text-purple-300"
              : "bg-gradient-to-r from-pink-300 via-yellow-300 to-purple-200 text-purple-900"
          }`}
          style={{backgroundSize:"200% 200%" ,
             animation:'gradient-x 15s ease infinite'
          }}
      >
        <h1 className="text-6xl font-extrabold mb-12 drop-shadow-lg tracking-wide select-none">
          Dark Mode
        </h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`relative px-14 py-5 rounded-3xl font-extrabold text-xl transition-transform duration-300
            transform hover:scale-105 active:scale-95
          bg-white bg-opacity-25 backdrop-blur-lg border border-white border-opacity-30 shadow-lg shadow-purple-700 text-white
  
          hover:bg-opacity-40`}
        >
          {darkMode ? "Switch to Light ☀️" : "Switch to Dark 🌙"}
          {/* نور ملایم اطراف دکمه */}
          <span
            className={`absolute inset-0 rounded-3xl opacity-60 filter blur-xl
              ${
                darkMode
                  ? "bg-purple-600 animate-pulse"
                  : "bg-pink-400 animate-pulse"
              }`}
            style={{ zIndex: -1 }}
          />
        </button>

        <p className="mt-10 text-2xl font-semibold tracking-wide select-none drop-shadow-sm">
          Current mode:{" "}
          <span className={`font-extrabold ${darkMode ? "text-purple-400" : "text-purple-700"}`}>
            {darkMode ? "Dark" : "Light"}
          </span>
        </p>
      </div>

      {/* انیمیشن گرادینت پس زمینه */}
      <style>{`
        @keyframes gradient-x {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        
      `}</style>
    </>
  );
}
