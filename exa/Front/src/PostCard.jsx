// PostCard.js
//👍 likes | 👎 dislikes | 👁️ views
export default function PostCard({title,body,views,reactions,tags}) {
  
    
  return (
    <div className="postCard">
       
        <h4 className="title">{title}</h4>
        <p className="postBody">{body}</p>
        <p className="tags">{tags.map((tag,i)=><span key={i}>#{tag}</span>)}</p>
        <p className="views">👍 {reactions.likes} | 👎 {reactions.dislikes} | 👁️ {views} views</p>
    </div>
  );
}



