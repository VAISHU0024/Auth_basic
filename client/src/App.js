import 'bootstrap/dist/css/bootstrap.min.css';
// import Main from './components/Main';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import Main from './components/Main';
// import Signup from './components/Signup';

function PrivateRoute({children}){
  const token=localStorage.getItem('token');
  return token?children:<Navigate to='/login'/>
}
function App() {
  return (
    <div>
       {/* <Signup/> */}
       {/* <Login/> */}
       {/* <Main/> */}
       <BrowserRouter>
        <Routes>
          <Route path='/' element ={
            <PrivateRoute>
              <Main/>
            </PrivateRoute> 
            }/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='*' element={
            <Navigate to="/" replace />}/>
        </Routes>
       </BrowserRouter>
    </div>
   
  );
}

export default App;
