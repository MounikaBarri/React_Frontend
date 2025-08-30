import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='description-box'>
      <div className="description-box-navigator">
        <div className="description-box-nav-box">Description</div>
        <div className="description-box-nav-box fade">Reviews (122)</div>
      </div>
      <div className="description-box-description">
        <p>An e-commerce website is an online store where buyers can browse, purchase, and pay for products and services. E-commerce websites allow businesses to process orders, manage shipping, and provide customer service.</p>
        <p>
        E-commerce, or electronic commerce, is the buying and selling of goods and services online. It can include transactions between businesses, consumers, or both. 
        </p>
      </div>
    </div>
  )
}

export default DescriptionBox
