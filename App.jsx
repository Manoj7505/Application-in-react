import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Course from './Course.jsx'
import Login from './login.jsx'
import CourseList from './CourseList.jsx'
import Child from './use.jsx'
import AdmissionForm from './Admission.jsx'




function App() {
  // const [count, setCount] = useState(0);

  // // Method to update count
  // function increaseCount() {
  //   setCount(count + 1);
  // }
  //  function decreaseCount() {
  //   setCount(count - 1);
  // }
  
  return (
    <>
      {/* <Nav /> */}
       {/* <Course  show={true} name={"manoj"} />  */}
       {/* <Course rate={10} /> */}
       {/* <Properities log={true}/> */} 
       {/* {/* <Login log={true}/> */}  
       {/* <div>
      <h2>Parent Count: {count}</h2>
      <Child onIncrease={increaseCount}  ondecrease={decreaseCount}/>
    </div> */}

     {/* <CourseList/> */}
     <AdmissionForm/>

  </>
  )
}

export default App
