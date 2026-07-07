import React from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios'

export const Form = ({readfunction, particulardata}) => {
  const [dishName, setDishName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [restaurant, setRestaurant] = useState('');
  const [category, setCategory] = useState('');

  // Dynamic Menu mapping based on Category
  const menuOptions = {
    "Veg": ["Ghee Roast Dosa", "Paneer Butter Masala", "Veg Meals", "Idli Vadai"],
    "Non-Veg": ["Chicken Biryani", "Mutton Biryani", "Pepper Chicken", "Fish Fry"],
    "Dessert": ["Gulab Jamun", "Rasmalai", "Falooda", "Ice Cream"]
  };

  useEffect(()=>{
    if (particulardata) {
      setDishName(particulardata.dishName || '');
      setQuantity(particulardata.quantity || '');
      setRestaurant(particulardata.restaurant || '');
      setCategory(particulardata.category || '');
    } else {
      clearForm();
    }
  },[particulardata])

  function addddatafun(e) {
    e.preventDefault();
    if (particulardata) {
      axios.put(`https://lydiabackendcr.onrender.com/editingdata/${particulardata._id}`,{dishName, quantity, restaurant, category}).then((output)=>{
        alert(output.data);
        readfunction();
        clearForm();
      })
    } else {
      axios.post('https://lydiabackendcr.onrender.com/creatingurl',{dishName, quantity, restaurant, category}).then((output)=>{
        alert(output.data);
        readfunction();
        clearForm();
      })
    }
  }

  function clearForm() {
    setDishName('');
    setQuantity('');
    setRestaurant('');
    setCategory('');
  }

  // Handle category change and reset dish so they don't mismatch
  function handleCategoryChange(e) {
    setCategory(e.target.value);
    setDishName(''); 
  }

  return (
    <div className="form-container">
        <h2 className="form-title">
          {particulardata ? "Modify Order 🛵" : "Hungry? Order Now 🛵"}
        </h2>
        
        <form onSubmit={addddatafun} className="order-form">
            
            <select value={restaurant} onChange={(event) => setRestaurant(event.target.value)} required className="input-field">
                <option value="" disabled>Select Restaurant</option>
                <option value="SS Hyderabad Biryani">SS Hyderabad Biryani</option>
                <option value="Adyar Ananda Bhavan (A2B)">Adyar Ananda Bhavan (A2B)</option>
                <option value="Buhari Hotel">Buhari Hotel</option>
                <option value="Murugan Idli Shop">Murugan Idli Shop</option>
                <option value="KFC">KFC</option>
            </select>

            {/* Dynamic Dish Dropdown */}
            <select value={dishName} onChange={(event)=>setDishName(event.target.value)} required className="input-field" disabled={!category}>
                <option value="" disabled>{category ? "Select Dish" : "Select Dietary Preference First"}</option>
                {category && menuOptions[category].map((dish, index) => (
                    <option key={index} value={dish}>{dish}</option>
                ))}
            </select>
            
            {/* Side-by-side Row */}
            <div className="input-row">
              <input type="number" placeholder='Qty' value={quantity} onChange={(event)=>setQuantity(event.target.value)} min="1" required className="input-field qty-input"/>
              
              <select value={category} onChange={handleCategoryChange} required className="input-field category-input">
                  <option value="" disabled>Dietary Preference</option>
                  <option value="Veg">🟩 Pure Veg</option>
                  <option value="Non-Veg">🟥 Non-Veg</option>
                  <option value="Dessert">🍰 Dessert</option>
              </select>
            </div>
            
            <button type="submit" className="submit-btn">
              {particulardata ? "Update Cart" : "ADD FOOD TO CART"}
            </button>
        </form>
    </div>
  )
}