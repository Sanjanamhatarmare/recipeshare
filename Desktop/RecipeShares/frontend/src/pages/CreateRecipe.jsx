
import React, { useState } from 'react'
 import api, { setAuthToken } from '../api'
 export default function CreateRecipe(){
 // For demo: create or set token here
 const [form, setForm] = useState({ title: '', description: '', ingredients:
 '', steps: '', category: '' })
 const [photo, setPhoto] = useState(null)
 const [message, setMessage] = useState('')
 // NOTE: You should login/register and set token properly. For demo, skip auth.
 const submit = async (e) => {
 e.preventDefault();
 try {
    const data = new FormData();
 data.append('title', form.title);
 data.append('description', form.description);
 // send arrays as JSON strings
 data.append('ingredients', JSON.stringify(form.ingredients.split(' ').map(s=>s.trim()).filter(Boolean)));
 data.append('steps', JSON.stringify(form.steps.split(' ').map(s=>s.trim()).filter(Boolean)));
 data.append('category', form.category);
 if (photo) data.append('photo', photo);
 const res = await api.post('/recipes', data, { headers: { 'Content-Type':
 'multipart/form-data' } });
 setMessage('Recipe created!');
 console.log(res.data);
 } catch (err) { console.error(err); setMessage(err.response?.data?.message
 || 'Error'); }
 }
 return (
 <div className="container">
 <h1>Create Recipe</h1>
 <form onSubmit={submit} className="form">
 <label>Title<input value={form.title} onChange={e=>setForm({...form,
 title:e.target.value})} required /></label>
 <label>Category<input value={form.category}
 onChange={e=>setForm({...form, category:e.target.value})} /></label>
 <label>Description<textarea value={form.description}
 onChange={e=>setForm({...form, description:e.target.value})} /></label>
 <label>Ingredients (one per line)<textarea value={form.ingredients}
 onChange={e=>setForm({...form, ingredients:e.target.value})} /></label>
 <label>Steps (one per line)<textarea value={form.steps}
 onChange={e=>setForm({...form, steps:e.target.value})} /></label>
 <label>Photo<input type="file" accept="image/*"
 onChange={e=>setPhoto(e.target.files[0])} /></label>
 <button className="btn" type="submit">Create</button>
 </form>
 {message && <div className="message">{message}</div>}
 </div>
 )
 }

