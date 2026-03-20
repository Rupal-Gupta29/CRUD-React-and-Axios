import React, { createContext, useState } from "react";

export const PostContext = createContext();
const PostContextProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({
    title: "",
    body: "",
  });
  const [postBeingEdited, SetPostBeingEdited] = useState(false);

  return (
    <PostContext.Provider
      value={{
        posts,
        setPosts,
        newPost,
        setNewPost,
        postBeingEdited,
        SetPostBeingEdited,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export default PostContextProvider;
