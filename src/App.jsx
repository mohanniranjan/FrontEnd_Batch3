// import { useState } from "react";
// import styles from "./App.module.css";

// export function App() {
//   let [users,setUsers]=useState([{id:1,name:"user1",age:20},{id:2,name:"user2",age:30}])
//   let [username,setUsername]=useState("")
//   let [age,setAge]=useState("")

// function addUser(){
//   let id=users.length+1
//   let newUsersData=[...users,{id:id,name:username,age:age}]
//   setUsers(newUsersData)

// }

// function updateUser(id){
//   let upadtedUsersData=users.map((user)=>{
//     if (user.id==id){
//       return {...user,name:username,age:age}

//     }else{
//       return user
//     }

//   })
//   setUsers(upadtedUsersData)

// }
//   return (
//     <>
//       <h1 className={styles.h1}>welcome to react</h1>
//       <h2>this is heading</h2>
//      name : <input type="text" name="username" value={username} onChange={(e)=>setUsername(e.target.value)}/>
//      <br />
//      age : <input type="text" name="age" value={age} onChange={(e)=>setAge(e.target.value)}/>
//       {console.log(username,age)}
//      {

//       users.map((user)=>{
//         return (
//           <div>
//             <h1>{user.id}</h1>
//             <h1>{user.name}</h1>
//             <h2>{user.age}</h2>
//              <button onClick={()=>updateUser(user.id)}>update</button>

//             <hr />
//           </div>
//         )

//       })
//      }

//      <button onClick={()=>addUser()}>addUser</button>

//     </>
//   );
// }

import { Routes, Route } from "react-router-dom";
// import Home from "./Pages/Home"
// import About from "./Pages/About"
// import Contact from "./Pages/Contact"
import Team from "./components/Team";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("./Pages/Home"));
const About = lazy(() => import("./Pages/About"));
const Contact = lazy(() => import("./Pages/Contact"));

function App() {
  return (
    <>
      <Suspense>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about/:name" element={<About />}>
            <Route path="team" element={<Team />}></Route>
          </Route>

          <Route path="/contact" element={<Contact />}></Route>
        </Routes>
      </Suspense>
    </>
  );
}
export default App;
