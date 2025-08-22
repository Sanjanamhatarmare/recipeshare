import React from 'react'
 import { Link } from 'react-router-dom'
 export default function RecipeCard({ recipe }){
 return (
 <div className="card">
 <Link to={`/recipes/${recipe._id}`}>
 <img src={recipe.photoURL || '/placeholder.jpg'} alt={recipe.title}
 className="card-img" />
 </Link>
 <div className="card-body">
 <h3 className="card-title">{recipe.title}</h3>
 <p className="card-meta">{recipe.category} •
 </p>
 </div>
 </div>
 )
}