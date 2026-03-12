import Actor from './Actor.jsx';
import './App.css';
import ToDo from './ToDo.jsx';
import Singer from './Singer.jsx';

import Libary from './Libary.jsx';

function App() {

  const actors = ['Rajjak', 'Shakib Khan', 'Alamgir', 'Jasim', 'Bappa Raj'];

  const singers = [
    {id: 1, name: 'Jems', age: 55},
    {id: 1, name: 'Ayub baccu', age: 45},
    {id: 1, name: 'Tahsan', age: 65}
  ]

  const Books = [
    {id: 1, name: 'Biology', price: 120},
    {id: 2, name: 'Physics', price: 230},
    {id: 3, name: 'Chemistry', price: 240},
    {id: 4, name: 'Higher Math', price: 450}
  ]


  const time = 50;
  return (
    <>
      <Libary books={Books}></Libary>




      {/* <h1>React Core Concept</h1>
      <Student></Student>
      <Student></Student>
      <Person></Person>
      <Developer name="Shahalam" tech="js"></Developer>
      <Developer name="Mirza"></Developer>

      <Device name="Laptop" price="200000tk"></Device>
      <Device name="Mobile" price="10000tk"></Device>
      <Device name="Tablet" price="20000000tk"></Device>

      <Player name="shakib" runs="10000"></Player>

      <Salami name="Eid ul fitor" amount="20tk"></Salami>
      <Salami name="Eid ul Ajha"></Salami>

      <Book name="love story" price="400"></Book>
      <Book name="Bussiness mind"></Book> */}

      {/* <Food name="Eat burger" isHungry={true}></Food>
      <Food name="thuristy Eat water" isHungry={false}></Food>
      <Food name="Eat some banana" isHungry={true}></Food> */}

      {/* <ToDo task='Revise javascript' isDone={false}></ToDo>
      <ToDo task='Html CSS' isDone={true} time="1000"></ToDo>
      <ToDo task='Take a shower' isDone={true}></ToDo> */}

      {/* {
        actors.map((actor) => <Actor actor={actor}></Actor>)
      }

      {
        singers.map((singer) => <Singer singer={singer}></Singer>)
      } */}



    </>
  )
}

function Book({name, price=500}){
  return(
    <div className='Student'>
      <p>Name: {name}</p>
      <p>Price: {price}</p>
    </div>


  )
}

function Salami ({name, amount=0}){
  return (
    <div className='Student'>
      <p>Salami for: {name}</p>
      <p>Amount: {amount}</p>
    </div>

  )
}

function Player ({name, runs}){
  return(
    <div className='Student'>
      <p>name: {name}</p>
      <p>Runs: {runs}</p>
    </div>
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
