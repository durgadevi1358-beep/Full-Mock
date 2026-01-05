import React, {  useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {fetchResource} from "../redux/PostCommentsTodosSlice.js"

function PostsCommentsTodos() {

const dispatch=useDispatch();

const {loading,error,data}=useSelector((state)=>state.Resource)


useEffect(()=>{
   dispatch(fetchResource("posts"))
   dispatch(fetchResource("comments"))
   dispatch(fetchResource("todos"))
},[])

  return (
    <div>
        {loading && <p>Loading....</p>}

        {!loading && error && <p>{error}</p>}
        {/* posts */}
          <div>
            <ul>
            {data.posts.length >0 && data.posts.map((post,i)=>{
                return <li className='' key={i}><span>{post.id}</span>---{post.title}</li>
            })}
            </ul>
          </div>
          {/* comments */}
          <div>
             <ul>
            {data.comments.length >0 && data.comments.map((comment,i)=>{
                return <li className='' key={i}><span>{comment.id}</span>---{comment.body}</li>
            })}
            </ul>
       
          </div>
          {/* {todos} */}
          <div>
             <ul>
            {data.todos.length >0 && data.todos.map((todos,i)=>{
                return <li className='' key={i}><span>{todos.id}</span>---{todos.title}</li>
            })}
            </ul>
          </div>
    </div>
  )
}

export default PostsCommentsTodos




