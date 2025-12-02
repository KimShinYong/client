import React from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import AllPosts from "./pages/AllPosts";
import MyPosts from "./pages/MyPosts";
import { useAuth } from "./context/AuthContext";
import "./App.css";

function App({ postService }) {
  const history = useNavigate();
  const { user, logOut } = useAuth();

  const onAllPosts = () => {
    history("/");
  };

  const onMyPosts = () => {
    history(`/${user.userid}`);
  };

  const onLogout = () => {
    if (window.confirm("로그아웃을 하시겟습니까?")) {
      logOut();
      history("/");
    }
  };

  return (
    <>
      <div className="app">
        <Header
          userid={user.userid}
          onLogout={onLogout}
          onAllPosts={onAllPosts}
          onMyPosts={onMyPosts}
        ></Header>
        <Routes>
          (
          <>
            <Route
              exact
              path="/"
              element={<AllPosts postService={postService} />}
            ></Route>
            <Route
              exact
              path="/:userid"
              element={<MyPosts postService={postService} />}
            ></Route>
          </>
          )
        </Routes>
      </div>
    </>
  );
}

export default App;
