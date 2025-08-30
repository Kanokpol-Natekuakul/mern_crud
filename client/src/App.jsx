import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'
import axios from 'axios'
import Post from './components/Post'
import Form from './components/Form'

function App() {
  const [message, setMessage] = useState('')
  const [posts, setPosts] = useState([])
  const [currentPost, setCurrentPost] = useState(null)

  // useEffect(()=>{
  //   axios.get('/posts/test').then(res=>{
  //     setMessage(res.data)
  //   })
    
  // },[])

  useEffect(()=>{
    const fetchPosts=async()=>{
      try {
        const {data}=await axios.get('/posts')
      } catch (error) {
        console.log('Error fetching post: ',error)
      }
    }
    fetchPosts()
  },[])
  

  return (
    <div>
      <h1>MERN stack</h1>
      <p>{message}</p>
      <Form setPosts={setPosts} currentPost={currentPost} setCurrentPost={setCurrentPost}/>
      <Post posts={posts} setPosts={setPosts} setCurrentPost={setCurrentPost}/>
    </div>
  )
}

export default App
