import React from "react";
import { useState, useMemo, useEffect} from "react";
import "../src/styles/App.css"
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import PostFilter from "./components/PostFilter";
import MyModal from "./UI/MyModal/MyModal";
import MyButton from "./UI/button/MyButton";
import { usePosts } from "./hooks/usePosts";
import axios from "axios"
import PostService from "./API/PostService";
import Loader from "./UI/Loader/Loader";
import { useFetching } from "./hooks/useFetching";
import {getPageArray, getPageCount} from "./components/utils/pages"
import Pagination from "./UI/pagination/Pagination";

function App() {
  const [posts, setPosts] = useState([ ])

  const [filter, setFilter] = useState({sort: "", query: ""})
  const [modal, setModal] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const sortedAndSearchedPosts = usePosts(posts, filter.sort, filter.query)

  const [fetchPosts, isPostsLoading, postError] = useFetching(async (limit, page) => {
    const response = await PostService.getAll(limit, page);
    setPosts(response.data)
    const toalCount = response.headers['x-total-count']
    setTotalPages(getPageCount(toalCount, limit))

  })
  
  useEffect(() => {
    fetchPosts(limit, page)
  }, [])

  const createPost = (newPost) => {
    setPosts([...posts, newPost])
    setModal(false);
  }

  const removePost = (post) => {
    setPosts(posts.filter(p => p.id !== post.id))
  }

  const changePage = (page) => {
    setPage(page)
    fetchPosts(limit, page)

  }

  return (
    <div className="App">
      <MyButton style={{marginTop: "30px"}} onClick={() => setModal(true)}>
        Создать пост
      </MyButton>
      <MyModal visible={modal} setVisible={setModal}>
        <PostForm create={createPost}></PostForm>
      </MyModal>
  
      <PostFilter
      filter={filter}
      setFilter={setFilter}
      />
      {postError &&
      <h1>Произошла ошибка ${postError}</h1>
      }
      {isPostsLoading
        ? <div style={{display: 'flex', justifyContent: 'center', marginTop: '50px'}}> <Loader> </Loader> </div>
        : <PostList remove={removePost} posts={sortedAndSearchedPosts} title="Список постов 1" />
      }
      <Pagination totalPages={totalPages} page={page} changePage={changePage}  />
    </div>
  );
}

export default App;
