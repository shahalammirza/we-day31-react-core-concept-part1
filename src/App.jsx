import './App.css'

function App() {
  return (
    <>
      <h1>Vite + React</h1>
      <Person></Person>
      <Pet></Pet>
      <Person></Person>
      <Person></Person>
      <Pet></Pet>
      <Sports></Sports>
    </>
  )
}
// this is a component
function Person(){
  const age = 28;
  const hobby = 'cricket'
  return(
    <h1>My name is shahalam {age} {hobby}</h1>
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
