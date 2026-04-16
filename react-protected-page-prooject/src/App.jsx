import { useState } from "react"


function App() {

 const[click,setClick] = useState(false);
 const[logclick,setLogClick] = useState(false);
 const[text,setText] = useState('');

 function homeBtn(){
  setClick(true);
  setText('Welcome to Home');
 }


 function dashBtn(){
  setClick(true);
  setText('Welcome to Dashboard');

  if(logclick===false){
    setText('Access denied');
  }

  else{
    setText('Welcome to dashboard')
  }
 }

  function logBtn(){



  if(logclick === false){
  setLogClick(true);
}

else{
  setLogClick(false);
}

 }

  return (
    <>
      


   <div className="h-screen flex justify-center items-center">



   <div className="w-[500px] h-[400px] rounded-xl bg-blue-100 flex flex-col justify-center items-center gap-8 p-4">



   <div className="font-bold text-3xl">Protected Page</div>

   <div className="flex items-center gap-6 mt-4">

   
   <button onClick={homeBtn} className="w-[80px] h-[60px] rounded-md text-white bg-blue-600 flex justify-center items-center">Home</button>

   <button onClick={dashBtn} className="w-[120px] h-[60px] rounded-md text-white bg-blue-600 flex justify-center items-center">Dashboard</button>

   </div>

   <button onClick={logBtn} className="w-[80px] h-[60px] rounded-md text-white bg-blue-600 flex justify-center items-center">{logclick? 'logout':'login'}</button>

   <div>{click? text:''}</div>
   


   </div>



   </div>



    </>
  )
}

export default App
