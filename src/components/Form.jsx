import { useContext } from "react";
import { addPostApi } from "../api/postApi";
import { PostContext } from "../context/PostContextProvider";

const Form = () => {
  const {
    posts,
    setPosts,
    newPost,
    setNewPost,
  } = useContext(PostContext);

  const handleChange = (e) => {
    setNewPost({ ...newPost, [e.target.name]: e.target.value });
  };

  const handleAddPost = async () => {
    try {
      const response = await addPostApi(newPost);
      console.log("add", response);
      if (response.status === 201) {
        setPosts([...posts, { ...response.data }]);
        setNewPost({ title: "", body: "" });
      }
    } catch (err) {
      console.log("Error in adding post:", err);
    }
  };
  
  return (
    <div className="flex items-center gap-4 p-4">
      <input
        type="text"
        name="title"
        placeholder="Enter title"
        className="w-64 rounded-md border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        value={newPost.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="body"
        placeholder="Enter description"
        className="w-80 rounded-md border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        value={newPost.body}
        onChange={handleChange}
      />

      <button
        type="submit"
        className="rounded-md bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        onClick={handleAddPost}
      >
       Add
      </button>
    </div>
  );
};

export default Form;
