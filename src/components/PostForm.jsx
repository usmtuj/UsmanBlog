import React from 'react'

const PostForm = ({ newPost, setNewPost, handleAddPost }) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    handleAddPost(newPost)
    setNewPost({ title: '', body: '' }) // очищаем поля
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Добавить Новый Пост</h3>
      <input
        type="text"
        placeholder="Заголовок"
        value={newPost.title}
        required
        onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
      />
      <textarea
        placeholder="Содержание текста"
        value={newPost.body}
        required
        onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
      ></textarea>
      <button type="submit">Добавить</button>
    </form>
  )
}

export default PostForm
