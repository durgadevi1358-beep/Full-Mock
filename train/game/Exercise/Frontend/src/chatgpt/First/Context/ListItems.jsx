import React, { useContext } from 'react'
import { TodoContext } from './ContextTodo'
import { Link } from 'react-router-dom'

function ListItems(){


const {user,handleRead,handleDelete}=useContext(TodoContext)


  return (
   <>
    <table className="table">
  <thead>
    <tr>
      <th scope="col">Id</th>
      <th scope="col">Name</th>
      <th scope="col">Email</th>
      <th scope='col'>Actions</th>
    </tr>
  </thead>
  <tbody>
    {
      user && user.map((task)=>{
           return    <tr key={task.id}>
      <td scope="row">{task.id}</td>
      <td>{task.name}</td>
      <td>{task.email}</td>
      <td><Link to={`/updateList/${task.id}`}><button className='btn btn-sm btn-info me-2'>Update</button></Link>
      <Link to={`/readList/${task.id}`}><button className='btn btn-sm btn-secondary me-2' onClick={()=>{handleRead(task.id)}}>Read</button></Link>
      <button className='btn btn-sm btn-danger' onClick={()=>handleDelete(task.id)}>Delete</button></td>
    </tr>
       })
    }
    
  </tbody>
</table>
   </>
  )
}

export default ListItems

