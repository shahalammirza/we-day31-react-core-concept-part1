// export default function ToDo({task, isDone, time= 0}){
//     if(isDone === true){
//         return <li>Done: {task} Duration: {time}</li>
//     }else{
//         return <li>Pending: {task}</li>
//     }
// }

// ternary operator
// export default function ToDo ({task, isDone, time=0}){
//     return isDone ? <li>Done: {task} Time: {time}</li> : <li>Not Done: {task}</li>
// }

// conditional rendaring: 4 &&
// export default function ToDo ({isDone, task, time}){
//     return isDone && <li>Done: {task} time: {time}</li>
// }


// conditional randering: 5
// export default function ToDo({isDone, task, time=0}){
//     return isDone || <li>Not Done: {task} Duration: {time}</li>
// }

// conditional rendaring: 6
export default function ToDo({task, isDone, time= 0}){
    let displayTime = time ? time : 100
    let listItem;
    if(isDone === true){
        listItem =  <li>Done: {task} Duration: {displayTime}</li>
    }else{
        listItem = <li>Pending: {task}</li>
    }
    return listItem
}