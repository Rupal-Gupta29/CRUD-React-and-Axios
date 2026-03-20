import Form from "./components/Form";
import PostList from "./components/PostList";

const App = () => {
  return (
    <div className="flex flex-col items-center">
      <Form />
      <PostList />
    </div>
  );
};

export default App;
