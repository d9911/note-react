import { Route, Routes, useLocation } from 'react-router-dom';
import AuthRoute from '../UI/AuthRoute/AuthRoute';
import PostList from '../UI/PostList/PostList';
import UserForm from '../UI/UserForm/UserForm';
import Home from './Home';
import PostPage from './PostPage';
import './todo.module.css';

const Page = () => {
  const { pathname } = useLocation();
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/auth"
        element={(
          <AuthRoute>
            <UserForm />
          </AuthRoute>
        )}
      />
      <Route path="/post" element={<PostList />} />
      <Route path="/posts/:id" element={<PostPage key={pathname} />} />
      <Route path="*" element={<p className="status">404 — page not found</p>} />
    </Routes>
  );
};

export default Page;
