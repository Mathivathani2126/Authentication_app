import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import LoginForm from "./components/Login";
import SignupForm from "./components/Signup";
import Main from "./components/Main";
function PrivateRoute({children}){
  const token = localStorage.getItem('token');
  return token?children:<Navigate to ='/login'/>
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <PrivateRoute>
            <Main/>
          </PrivateRoute>
        }
        />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="*" element={<Navigate to='/' replace/>}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;