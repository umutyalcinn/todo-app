import { useRef, useState } from "react"
import Task from "../Task";
import "./style.css"

const TodoList = () => {

    const [tasks, setTasks] = useState<any[]>([]);
    const descriptionRef = useRef<any>(null);

    const addTask = (description: string) => {
        setTasks([...tasks, {description: description, isCompleted: false}])
    }

    const handleAddTask = () => {
        addTask(descriptionRef.current.value)
        descriptionRef.current.value = "";
    }

    const handleDelete = (index: number) => {
        setTasks(() => {
            return tasks.filter((_, i) => {
                return i !== index;
            })
        })
    }

    const handleChange = (index: number) => {
        setTasks(() => {
            return tasks.map((v, i) => {
                if(index === i){
                    return {...v, isCompleted: !v.isCompleted}
                }
                else{
                    return v
                }
            })
        })
    }

    return <div>
        {tasks.map((value, index) => {
            return <Task index={index} key={index} description={value.description} isCompleted={value.isCompleted} 
            handleChange={handleChange} handleDelete={handleDelete}/>
        })}
        <input type="text" ref={descriptionRef}/>
        <button className="add-button" type="button" onClick={handleAddTask}>Ekle</button>
    </div>
}
 export default TodoList
