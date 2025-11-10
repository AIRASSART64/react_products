
import { Routes, Route } from 'react-router-dom'
import Products from './composants/Products'
import Show from './composants/Show'
import NewProduct from './composants/NewProduct'
import UpdateProduct from './composants/UpdateProduct'
import Header from './composants/Header'
import './App.css'

function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<Show />} />
        <Route path="/products/create" element={<NewProduct />} />
        <Route path="/products/:id/set" element={<UpdateProduct />} />

      </Routes>
    </>
  )
}

export default App
