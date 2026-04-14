import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './productDetails.css'
export const ProductDetails = ({ products }) => {
    const { id } = useParams()
    
      const [product, setProduct] = useState(null); 
      
      useEffect(() => {
        const fetchProduct = async () => {
          try {
            const product = products.find(p => p.id === parseInt(id))
            setProduct(product);
          } catch (error) {
            console.error('Error fetching product:', error);
          }
        }
        fetchProduct();
      }, [id, products]);

    if (!product) {
        return <div>Loading...</div>;
    }

    return (
        <div className='productDetailsContainer'>
            <div className='productCard'>
                <div className='productImageSection'>
                    <img className='productImage' src={product.image} alt={product.title} />
                </div>
                <div className='productInfo'>
                    <h1 className='title'>{product.title}</h1>
                    <div className='ratingSection'>
                        <span className='rating'>{product.rating?.rate}</span>
                        <span className='count'>({product.rating?.count} reviews)</span>
                    </div>
                    <p className='price'>${product.price}</p>
                    <p className='category'>Category: {product.category}</p>
                    <p className='description'>{product.description}</p>
                    <button className='buynow'>Buy Now</button>
                </div>
            </div>
        </div>
    )
}