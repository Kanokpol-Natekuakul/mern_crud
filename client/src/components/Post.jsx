import axios from 'axios'
import React from 'react'

function Post({posts,setPosts,setCurrentPost}) {

  const hdlDelete=async(id)=>{
    await axios.delete(`/posts/${id}`)
    const {data}=await axios.get('/posts')
    setPosts(data)
  }
  return (
    <div>
      <h2>Posts</h2>
      {posts.map(post=>(
        <div key={post._id} style={{border:'1px solid #ccc',padding:'10px 0',margin:'10px 0'}}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <button onClick={()=>setCurrentPost(post)}>Edit</button>
          <button onClick={()=>hdlDelete(post._id)}>Delete</button>
        </div>
      ))}
      
    </div>
  )
}

export default Post