import {Route, Routes} from 'react-router-dom';
import AuthRoute from '../UI/AuthRoute/AuthRoute';
import UserForm from '../UI/UserForm/UserForm';
import './todo.module.css';
const Page = () => {
  return (
    <>
      <Routes>
        <Route
          path="/auth"
          element={
            <AuthRoute>
              <UserForm />
            </AuthRoute>
          }
        />
        <Route path="*" element={<div>404</div>} />
      </Routes>
    </>
  );
};

export default Page;
