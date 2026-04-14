import { useNavigate } from 'react-router-dom'
import './cards.css'

export const Cards =({product}) => {
const navigate = useNavigate()
    const handleClick = () => {
      navigate(`/productDetails/${product.id}`)
    }

    return (

        <div  >
            <div className="Eachproduct" onClick={() => handleClick()}>
            <div className='imageDiv' ><img className='productImage' src={product.image} alt="image" /></div>
            <div className='titleName'>{product.title}</div>
            <div className='price'>${product.price}</div>
            </div>
        </div>
    )
}