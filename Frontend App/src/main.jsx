import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux';
import App from "./App.jsx"
import { store } from './app/store.js';
import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router-dom";
import Login from './features/students/Login.jsx';
import StudentTable from './features/students/studentTable.jsx';
import AddStudent from './features/students/addstudents.jsx';
import UpdateStudent from './features/students/updatestudents.jsx';



;

  const router = createBrowserRouter([
    {
          path: "/",
          element:<Login> </Login>,
    },{
         path:"/",
         element:<App></App>,
          children:[
            {
            path:"/students",
            element:
              <StudentTable> </StudentTable>
         },
         {
            path:"/addStudent",
            element:<AddStudent></AddStudent>
         },
         {
            path:"/updateStudent/:id",
            element:<UpdateStudent> </UpdateStudent>
         },
        
      ]
    },  
    
]);
  createRoot(document.getElementById('root')).render(
    <Provider store={store}>
       <RouterProvider router={router}>
       </RouterProvider>
    </Provider>
     
 )