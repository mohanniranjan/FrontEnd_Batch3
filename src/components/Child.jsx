import GrandChild from "./GrandChild"
function Child({parent}){
    return <>
    <h1>this is child component</h1>
    <GrandChild parent={parent}></GrandChild>

    </>
}

export default Child