import React, { useEffect, useState } from "react";
import axios from "axios";

function Jsondata() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasmore, setHasmore] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (loading || !hasmore) {
        return;
      }
      setLoading(true);
      try {
        let fetchingPosts = await axios(
          `https://jsonplaceholder.typicode.com/comments?_page=${page}&_limit=30`
        );
        let fetchedItems = fetchingPosts.data;
        if (fetchedItems.length == 0) {
        return  setHasmore(false);
        }
       else{
        console.log(fetchedItems);
        setPosts((prev) => [...prev, ...fetchedItems]);
       }   
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 1 >=
        document.documentElement.scrollHeight && !loading && hasmore
      ) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading,hasmore]);

  return (
    <div>
         {
            loading && <>Loading....</>
        }
      {posts &&
        posts.map((post) => {
          return <li key={post.id}>{post.name}</li>;
        })}
       
        {
          !hasmore && <div>No Data Found</div>
        }
    </div>
  );
}

export default Jsondata;























