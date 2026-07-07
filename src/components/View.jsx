import React from 'react'
import { Form } from './Form'
import axios from 'axios'
import { useState, useEffect } from 'react'

export const View = () => {
  const [myalldata, setMyalldata] = useState([]);
  const [particulardata, setParticulardata] = useState(null);
  
  // Image dictionary mapped to exact dropdown names
  const foodImages = {
    "Ghee Roast Dosa": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&q=80",
    "Paneer Butter Masala": "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?auto=format&fit=crop&w=400&q=80",
    "Veg Meals": "https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=400&q=80",
    "Idli Vadai": "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?auto=format&fit=crop&w=400&q=80",
    "Chicken Biryani": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80",
    "Mutton Biryani": "https://images.unsplash.com/photo-1631515243349-e0cb4511d489?auto=format&fit=crop&w=400&q=80",
    "Pepper Chicken": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80",
    "Fish Fry": "https://images.unsplash.com/photo-1599487405270-864b9715a31e?auto=format&fit=crop&w=400&q=80",
    "Gulab Jamun": "https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&w=400&q=80",
    "Rasmalai": "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=400&q=80",
    "Falooda": "https://images.unsplash.com/photo-1558237278-f72be00dc0f8?auto=format&fit=crop&w=400&q=80",
    "Ice Cream": "https://images.unsplash.com/photo-1570197781417-0a82375990ea?auto=format&fit=crop&w=400&q=80"
  };
  
  const fallbackImg = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80";

  useEffect(()=>{
    axios.get("https://lydiabackendcr.onrender.com/alldata").then((output)=>{
      setMyalldata(output.data);
    })
  },[])

  function readfunction() {
      axios.get("https://lydiabackendcr.onrender.com/alldata").then((output)=>{
        setMyalldata(output.data);
      })
  }

  function deletefunction(params) {
    if(window.confirm(`Cancel order for ${params.dishName}?`)){
      axios.delete(`https://lydiabackendcr.onrender.com/datadelete/${params._id}`).then((output)=>{
        alert(output.data);
        readfunction();
      })
    }
  }

  return (
    <div className="view-container">
        
        {/* Centered App Headers */}
        <div className="app-header">
            <h1 className="app-title">QuickBite</h1>
            <p className="app-subtitle">Hot food, delivered lightning fast.</p>
        </div>

        <Form readfunction={readfunction} particulardata={particulardata}></Form>
        
        {/* Centered Section Header */}
        <div className="deliveries-header">
            <h2 className="orders-title">Active Deliveries</h2>
        </div>
        
        <div className="orders-grid">
        {
          Array.isArray(myalldata) ? (
            myalldata.map((onedata, index)=> (
                <div key={index} className="order-card">
                  
                  {/* Image and Badge Wrapper */}
                  <div className="image-container">
                      <img 
                        src={foodImages[onedata.dishName] || fallbackImg} 
                        alt={onedata.dishName} 
                        className="food-image" 
                      />
                      <div className={`category-badge ${onedata.category ? onedata.category.toLowerCase() : ''}`}>
                        {onedata.category}
                      </div>
                  </div>

                  <div className="card-content">
                    <div>
                      <h3 className="dish-name">{onedata.dishName}</h3>
                      <p className="restaurant-name">from {onedata.restaurant}</p>
                      
                      <div className="quantity-box">
                          <p>Quantity: <span>{onedata.quantity}</span></p>
                      </div>
                    </div>
                    
                    {/* Modern Action Buttons */}
                    <div className="btn-group">
                      <button onClick={()=>setParticulardata(onedata)} className="action-btn edit-btn">Modify</button>
                      <button onClick={()=>deletefunction(onedata)} className="action-btn delete-btn">Cancel</button>
                    </div>
                  </div>
                  
                </div>
              )
            )
          ) : (
            <p className="loading-text">Fetching live orders...</p>
          )
        }
        </div>
    </div>
  )
}