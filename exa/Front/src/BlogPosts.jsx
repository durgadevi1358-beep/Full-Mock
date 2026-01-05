// App.js
import "./post.css";
import PostCard from "./PostCard.jsx"
import posts from "./postsData.js"
export default function BlogPosts() {
  
   
    
  return (
    <div>
      <h2>Blog Posts </h2>
      <div className="card-container">
     {posts  && posts.length>0 ? posts.map((post)=>{ return <PostCard key={post.id} title={post.title}  body={post.body}
     reactions={post.reactions} tags={post.tags} views={post.views}  />}):<div>No Posts Available</div>}
     </div>
    </div>
  );
}
