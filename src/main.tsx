import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import ListaProduto from './routes/ListaProduto/Index.tsx'
import FormProduto from './routes/FormProduto/index.tsx'

const router = createBrowserRouter([{
  path:'/',
  element: <App/>,
  children:[
    {path:'/', element: <ListaProduto/>},
    {path:'/incluir', element:<FormProduto/>},
    {path:'/editar/:id', element:<FormProduto/>}
  ]
}])
//usar o formulado e trocar vai usar o mesmo formulario e uma hora ele vai criar outro e outro momento vai editar vai precisar criar uma rota nova
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
