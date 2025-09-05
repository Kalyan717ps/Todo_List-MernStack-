import React, { useEffect, useState } from 'react';
import Create from './Create';
import axios from 'axios';
import { BsCircleFill, BsFillTrashFill, BsFillCheckCircleFill } from 'react-icons/bs';


function Home() {
    const [todos, setTodos] = useState([]);
    useEffect(() => {
      axios.get('http://127.0.0.1:3001/get')
      .then(result => setTodos(result.data))
      .catch(err =>  console.log(err));
    }, []);

    const handleEdit = (id) => {
      axios.put('http://127.0.0.1:3001/update/'+id)
      // eslint-disable-next-line no-unused-vars
      .then(result => {
        location.reload(true);
      })
      .catch(err =>  console.log(err));
    }
    const handleDelete = (id) => {
      axios.delete('http://127.0.0.1:3001/delete/'+id)
      // eslint-disable-next-line no-unused-vars
      .then(result => {
        location.reload(true);
      })
      .catch(err =>  console.log(err));
    }
    
  return (
    <div className='home'>
        <h1>Todo List</h1>
        <Create />
        <br />
        {
          todos.length === 0
          ?
          <div><h2>No Records</h2></div>
          :
          todos.map(todo => (
            <div className='task'>
              <div className='checkbox' onClick={() => handleEdit(todo._id)}>
                {todo.done ?
                  <BsFillCheckCircleFill className='icon'></BsFillCheckCircleFill>
                  :
                  <BsCircleFill className='icon notdone' />
                }
                <p className={todo.done ? "line_through" : ""}>{todo.task}</p>  
              </div>
              <div>
                <span><BsFillTrashFill className='icon' onClick={() => handleDelete(todo._id)}/></span>
              </div>
            </div>
          ))
        }
    </div>
  )
}

export default Home