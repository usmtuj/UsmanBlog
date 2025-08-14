import React from 'react'
import { auth } from '../firebaseConfig'

const PostList = ({ posts, handleDeletePost }) => {
  const currentUser = auth.currentUser

  return (
    <div className="PostList-box">
      <h1>Список постов</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.author}</p>
            <p>{post.body}</p>
            {currentUser && currentUser.uid === post.authorId && (
              <button onClick={() => handleDeletePost(post.id)}>
                Удалить свой пост
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PostList
