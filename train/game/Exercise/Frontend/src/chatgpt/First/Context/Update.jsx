import React, { useContext } from 'react'
import { TodoContext } from './ContextTodo'
import { useParams } from 'react-router-dom';

function Update() {
  
  let {id}=useParams()

    const {handleUpdate,nameRef,emailRef}=useContext(TodoContext)




return (
    <>
      <form className="row g-3 align-items-center">
        <h2>Update a User</h2>
        <div className="col-12">
          <label className="visually-hidden" htmlFor="inlineFormInputGroupUsername">
            Username
          </label>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              id="inlineFormInputGroupUsername"
              placeholder="Username"
                    ref={nameRef}
            />
          </div>
        </div>
        <div className="col-12">
          <label className="visually-hidden" htmlFor="inlineFormInputGroupEmail">
            Email
          </label>
          <div className="input-group">
            <input
              type="email"
              className="form-control"
              id="inlineFormInputGroupEmail"
              placeholder="Email"
              ref={emailRef}
            />
          </div>
        </div>
        <div className="col-12">
          <button type="button" onClick={()=>handleUpdate(id)} className="btn btn-primary">
            Update
          </button>
        </div>
      </form>
    </>
  );
}

export default Update
