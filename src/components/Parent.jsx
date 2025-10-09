import Child from "./Child"
function Parent(){
    let parent="parent to grandchild propagation"
    return <>
    <h1>this is parent component</h1>
    <Child parent={parent}></Child> 
    </>
}

export default Parent