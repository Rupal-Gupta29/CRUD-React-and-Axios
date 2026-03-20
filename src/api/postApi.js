import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export function getPostsApi() {
  return api.get("/posts");
}

export function deletePostApi(id) {
  return api.delete(`/posts/${id}`);
}

export function addPostApi(post) {
  return api.post("/posts", post);
}

export function editPostApi(id, updatedPost) {
  return api.put(`/posts/${id}`, updatedPost);
}
