import { useContext } from "react";
import { addPostApi, editPostApi } from "../api/postApi";
import { PostContext } from "../context/PostContextProvider";

const Form = () => {
  const {
    postList,
    setPostList,
    post,
    setPost,
    postBeingEditted,
    setPostBeingEditted,
  } = useContext(PostContext);

  const handleChange = (e) => {
    setPost({ ...post, [e.target.name]: e.target.value });
  };

  const handleAddPost = async () => {
    try {
      const response = await addPostApi(post);

      if (response.status === 201) {
        setPostList([...postList, { ...response.data }]);
        setPost({ title: "", body: "", id: "" });
      }
    } catch (err) {
      console.log("Error in adding post:", err);
    }
  };

  const handleEdittedPost = async () => {
    try {
      const response = await editPostApi(post.id, post);
      if (response.status === 200) {
        let updatedList = postList.map((postItem) => {
          return postItem.id === post.id ? response.data : postItem;
        });
        setPostList(updatedList);
        setPost({
          title: "",
          body: "",
          id: "",
        });
        setPostBeingEditted(false);
      }
    } catch (err) {
      console.log("Error in updating the post: ", err);
    }
  };

  return (
    <div className="flex items-center gap-4 p-4">
      <input
        type="text"
        name="title"
        placeholder="Enter title"
        className="w-64 rounded-md border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        value={post.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="body"
        placeholder="Enter description"
        className="w-80 rounded-md border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        value={post.body}
        onChange={handleChange}
      />

      <button
        type="submit"
        className="rounded-md bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        onClick={postBeingEditted ? handleEdittedPost : handleAddPost}
      >
        {postBeingEditted ? "Edit" : "Add"}
      </button>
    </div>
  );
};

export default Form;
