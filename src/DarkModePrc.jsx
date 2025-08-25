import React, { useState } from 'react'

export default function DarkModePrc() {
  const[darkMode , setDarkMode]=useState(false)
    return (
   <>  <div className={`fixed inset-0 flex flex-col justify-center items-center ${
    darkMode?
    "bg-gradient-to-tr from-purple-900 via-gray-900 to-black text-purple-300" :
    "bg-gradient-to-tr from-pink-300 via-yellow-300 to-purple-300 text-purple-900" 

   }`}
   style={{backgroundSize:"200% 200%" ,
             animation:'gradient-x 15s ease infinite'
          }}
   >
     <h1>DARK MODE</h1>
      <button onClick={()=>setDarkMode(!darkMode)}
        className={`relative px-15 py-5 rounded-2xl shadow-lg font-bold transition-transform duration-300 transform hover:scale-105   bg-white bg-opacity-25 
            blackdrop-blur-lg shadow-purple-700 hover:bg-opacity-50 `}
        >
        {darkMode? "switch to light" : "switch to Dark"}
        
         <span className={` absolute inset-0 rounded-2xl opacity-60 filter blur-xl ${
            darkMode? "bg-purple-600 animate-pulse":
                      "bg-pink-400 animate-pulse"
         }`} 
         style={{zIndex: -1}}
         />

     
      </button>
      <p>
        <span>
        current mode:{""}
            {darkMode ? "Dark" : "Light"}
        </span>
      </p>
    </div>
      {/* <style>{`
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
    
      `}</style> */}
      <style>
        {`
          @keyframes gradient-x{
     0%{
     background-position :0% 50%;
     }
     50%{
     background-position :100% 50%;
     }
     100%{
     background-position :0% 50%;
     }
          }`
        }
      </style>
   </>
  )
}
