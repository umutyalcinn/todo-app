import { ChangeEventHandler } from 'react'
import './style.css'

type TaskProps = {
    description: string
    isCompleted: boolean
    handleChange: (index: number) => void
    handleDelete: (index: number) => void
    index: number
}


const Task = (props: TaskProps) => {

    return <div className="task">
        <input id={"task-check-" + props.index} type="checkbox" onChange={() => props.handleChange(props.index)} checked={props.isCompleted}/>
        <label htmlFor={"task-check-" + props.index.toString()}>{props.description}</label>
        <span className="remove-todo" onClick={() => props.handleDelete(props.index)}>X</span> 
    </div>
}

export default Task
