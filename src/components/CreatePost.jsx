import { useState, useRef, useContext } from "react";

import { PostContext, UserContext } from "../App";
const CreatePost = () => {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [user] = useContext(UserContext)
  const {dispatch} = useContext(PostContext)

  const imageRef = useRef();
  const contentRef = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (content === "" && image === null) return;
    const newPost = { id: Date.now(), content, image, user, date: new Date().toLocaleString()};
    // setPosts([newPost, ...posts]);

    dispatch({type: "ADD_NEW_POST", payload: {post: newPost}})
    

    setContent("");
    imageRef.current.value = "";
    setImage(null);
    contentRef.current.focus();
  };

  return (
    <div>
      <h2>Create Post</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Post Content"
          onChange={(event) => setContent(event.target.value)}
          value={content}
          ref={contentRef}
        />
        <input
          type="file"
          onChange={(event) => setImage(event.target.files[0])}
          ref={imageRef}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default CreatePost;
