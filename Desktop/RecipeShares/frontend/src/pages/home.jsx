import React, { useEffect, useState } from 'react'
 import api from '../api'
 import RecipeCard from '../components/RecipeCard'
 export default function Home(){
 const [recipes, setRecipes] = useState([])
 useEffect(()=>{ api.get('/ recipes').then(r=>setRecipes(r.data)).catch(console.error) },[])
 return (
 <div className="container">
 <h1>All Recipes</h1>
 <div className="grid">
{recipes.map(r => <RecipeCard key={r._id} recipe={r} />)}
 </div>
 </div>
 )
 }