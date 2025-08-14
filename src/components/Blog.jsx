import React, { useState, useEffect } from 'react'
import PostList from './PostList'
import PostForm from './PostForm'
import { auth, database } from '../firebaseConfig'
import { ref, set, onValue, remove } from 'firebase/database'

const Blog = () => {
  const [posts, setPosts] = useState([])
  const [newPost, setNewPost] = useState({ title: '', body: '' })

  useEffect(() => {
    const postsRef = ref(database, 'posts')
    onValue(postsRef, (snapshot) => {
      const data = snapshot.val()
      const loadedPosts = []
      for (let id in data) {
        loadedPosts.push({ id, ...data[id] })
      }
      setPosts(loadedPosts)
    })
  }, [])

  const handleAddPost = (post) => {
    const postId = Date.now()
    set(ref(database, 'posts/' + postId), {
      title: post.title,
      body: post.body,
      author: auth.currentUser?.email,
      authorId: auth.currentUser?.uid,
    })
  }

  const handleDeletePost = (postId) => {
    remove(ref(database, 'posts/' + postId))
  }

  return (
    <>
      <PostForm
        newPost={newPost}
        setNewPost={setNewPost}
        handleAddPost={handleAddPost}
      />
      <PostList posts={posts} handleDeletePost={handleDeletePost} />
    </>
  )
}

export default Blog
