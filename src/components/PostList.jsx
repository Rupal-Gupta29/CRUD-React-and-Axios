import { useContext, useEffect } from "react";
import { PostContext } from "../context/PostContextProvider";
import { getPostsApi } from "../api/postApi";
import PostCard from "../components/PostCard";

const PostList = () => {
  const { postList, setPostList } = useContext(PostContext);

  async function getPosts() {
    try {
      const response = await getPostsApi();
      console.log("response", response);
      if (response.status === 200) {
        setPostList(response.data);
      }
    } catch (err) {
      console.log("Error in fetching the post: ", err);
    }
  }

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 p-6">
      {postList &&
        postList.map((post) => <PostCard postData={post} key={post.id} />)}
    </div>
  );
};

export default PostList;
