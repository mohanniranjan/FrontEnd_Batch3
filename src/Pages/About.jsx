import { Link,Outlet, useLocation, useParams } from "react-router-dom"

function About (){
    let {name}=useParams()
    // let location=useLocation()
    // let query=new URLSearchParams(location.search)
    // let name=query.get("name")
    // let age=query.get("age")

    return<>
    <h1>this is about page</h1>
 <h1>{name}</h1>
    <Link to ="team">team</Link>
    <Outlet/>
    
    </> 
}

export default About