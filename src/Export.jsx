let myName="Hero"
let lastname='1'
// export {myName}
// export {lastname}
function add(){
    let a=20
    let b=30
    return `sun=${a+b}`
}
function mul1(a,b){
      return `mul=${a*b}`
}

function export1(){
    return(
        <>
        <h1>hiiiiiiii</h1>
        </>
    )

}



export {lastname,add,export1,mul1}

export default myName
