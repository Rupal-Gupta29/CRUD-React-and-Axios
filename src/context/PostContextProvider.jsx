import React, { createContext, useState } from "react";

export const PostContext = createContext();
const PostContextProvider = ({ children }) => {
  const [postList, setPostList] = useState([]);
  const [post, setPost] = useState({
    title: "",
    body: "",
    id: "",
  });
  const [postBeingEditted, setPostBeingEditted] = useState(false);

  return (
    <PostContext.Provider
      value={{
        postList,
        setPostList,
        post,
        setPost,
        postBeingEditted,
        setPostBeingEditted,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export default PostContextProvider;
