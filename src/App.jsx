
import { useState, useEffect } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import { Cards } from './cards'
import { ProductDetails } from './productDetails'
import { Header } from './header'
import { Footer } from './footer'

function App() {

  const [products, setProducts] = useState([])

  useEffect(() =>{
    const fetchProducts = async () => {
    
      let productsData = await fetch("https://fakestoreapi.com/products")
      productsData = await productsData.json()
      setProducts(productsData)
    }
    fetchProducts()
  },[])

  return (
    <div className='app-layout'>
      <Header />
      <div className='app-content'>
        <Routes>
          <Route path="/" element={
            <div className='products'>
              {products.map((product)=> (
                <Cards key={product.id} product={product} />
              ))}
            </div>
          } />
          <Route path="/productDetails/:id" element={<ProductDetails products={products} />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App
