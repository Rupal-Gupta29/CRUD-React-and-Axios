import { useContext } from "react";
import { deletePostApi, editPostApi } from "../api/postApi";
import { PostContext } from "../context/PostContextProvider";

const PostCard = ({ postData }) => {
  const { postList, setPostList, setPost, setPostBeingEditted } =
    useContext(PostContext);

  const handleDeletePost = async () => {
    try {
      const response = await deletePostApi(postData.id);
      if (response.status === 200) {
        let updatedPostList = postList.filter(
          (post) => post.id !== postData.id,
        );
        setPostList(updatedPostList);
      }
      console.log(response);
    } catch (err) {
      console.log("Error in deleting the post: ", err);
    }
  };

  const handleEditPost = () => {
    setPostBeingEditted(true);
    setPost(postData);
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800">
        {postData.id}. {postData.title}
      </h2>
      <p className="mt-2 text-gray-600">{postData.body}</p>

      <div className="mt-4 flex gap-3">
        <button
          className="rounded-md bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
          onClick={handleEditPost}
        >
          Edit
        </button>
        <button
          className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600"
          onClick={handleDeletePost}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default PostCard;
