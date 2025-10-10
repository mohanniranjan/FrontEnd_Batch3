
import Footer from "../components/Footer"
import Header from "../components/Header"
import ProductList from "../components/ProductList"
import Parent from "../components/Parent"
import Register from "./Register"
function Home(){
    return <>
    <Header/>
    <Register/>
    
    <ProductList/>
    <Parent></Parent>
    
    <Footer/>


    </>
}

export default Home