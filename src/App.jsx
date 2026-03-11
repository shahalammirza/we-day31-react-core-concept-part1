import './App.css'

function App() {
  return (
    <>
      <h1>React Core Concept</h1>
      <Student></Student>
      <Student></Student>
      <Person></Person>
      <Developer name="Shahalam" tech="js"></Developer>
      <Developer name="Mirza"></Developer>

      <Device name="Laptop" price="200000tk"></Device>
      <Device name="Mobile" price="10000tk"></Device>
      <Device name="Tablet" price="20000000tk"></Device>
    </>
  )
}

function Device(props){
  return(
    <div style={{
      color: 'yellow',
      border: '4px solid yellow',
      padding: '10px',
      borderRadius: '30px'
    }}>
        <h3>Device: {props.name}</h3>
        <h3>Price: {props.price}</h3>
    </div>
  )
}

function Developer(props){
  console.log(props)
  return (
    <div style={{
      border: "3px solid green",
      textAlign: 'left',
      padding: '10px'
    }}>
      <h3>Developer: {props.name}</h3>
      <h3>Technology: {props.tech}</h3>
    </div>

  )
}
// this is a component
function Person(){
  const age = 28;
  const hobby = 'cricket'
  const personStyle = {
    color: 'red',
    border: '10px solid red',
    padding: '50px',
    textAlign: 'left'
  }
  return(
    <h1 style={personStyle}>My name is shahalam {age} {hobby}</h1>
  )
}

function Student(){
  return(
    <div className='Student'>
        <p>Name: </p>
        <p>Dept: </p>
    </div>

  )
}

// component 2
function Pet (){
  return(
    <div>
      <p>I have a dog. his name is lallu</p>
      <ul>
        <li>dog</li>
        <li>cow</li>
        <li>Hen</li>
      </ul>
    </div>

  )
}

function Sports (){
  return(
    <>
      <h1>Sports which i love so much</h1>
      <ul>
        <li>cricket</li>
        <li>Football</li>
        <li>badminton</li>
      </ul>
    </>
  )
}
export default App
