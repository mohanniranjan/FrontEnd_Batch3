import { Link } from "react-router-dom"



function Header (){
    let name="user"
    return<>
    <h1>this is header section</h1>
    <div style={{display:"flex",gap:"100px"}}>
       
        <Link to={`/about/${name}`}>About</Link>
         <Link to="/contact">Contact</Link>
    </div>
    </> 
}


export default Header
