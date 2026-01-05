// 5️⃣ Infinite Scroll List (Like Instagram)

// Requirements:

// When scrolled to bottom → load more data

// Show loader

// Prevent duplicate calls

// Concepts Tested: scroll events, pagination, API.

import axios from "axios";
import React, { useEffect, useState } from "react";

function Shimmer() {
  return (
    <div className="p-4 border rounded shadow bg-gray-200 animate-pulse h-20 w-full mb-2"></div>
  );
}

function InfinteScroll() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loadmore, setLoadmore] = useState(true);
  let limit = 20;

  const fetchPost = async () => {
    setLoading(true);
    setError(null);

    try {
      let fetchPosts = await axios.get(
        `https://jsonplaceholder.typicode.com/posts?_limit=${limit}&_page=${page}`
      );
      console.log(fetchPosts.data);

      if (fetchPosts.data.length == 0) {
        setLoadmore(false);
      return  
    }

      setPosts((prev) =>  [...prev, ...fetchPosts.data] );
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [page]);

  useEffect(()=>{
    const handleScroll=()=>{        
        if(window.innerHeight+document.documentElement.scrollTop +1 >=document.documentElement.scrollHeight && !loading && loadmore){
            setPage(prev=>prev+1)
        }
    }
    window.addEventListener("scroll",handleScroll)
     return ()=>window.removeEventListener("scroll",handleScroll)

  },[loadmore,loading])

  console.log(posts, "hgvgh");

  return (
    <div>
      <div>
        {loading && <>
        <Shimmer/>
        <Shimmer/>
        <Shimmer/>
        </>}
        {!loading && error && <p>{error}</p>}
        {!loading &&
          posts &&
          posts.map((post, i) => {
            return <li key={i} className="text-2xl p-2 m-2">{post.title}</li>;
          })}
      </div>
    </div>
  );
}

export default InfinteScroll;
