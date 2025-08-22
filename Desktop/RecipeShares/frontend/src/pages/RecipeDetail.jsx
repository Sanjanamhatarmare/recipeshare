import React, { useEffect, useState } from 'react'
 import { useParams } from 'react-router-dom'
 import api from '../api'
 13
export default function RecipeDetail(){
 const { id } = useParams()
 const [r, setR] = useState(null)
 const [tab, setTab] = useState('ingredients')
 const [checked, setChecked] = useState({})
 const [comment, setComment] = useState('')
 useEffect(()=>{ api.get(`/recipes/${id}
 `).then(res=>setR(res.data)).catch(console.error) },[id])
 const postComment = async () => {
 try {
 // user must be authenticated (demo will fail if not)
 await api.post(`/recipes/${id}/comments`, { text: comment });
 const res = await api.get(`/recipes/${id}`);
 setR(res.data); setComment('');
 } catch (err) { console.error(err); }
 }
 if(!r) return <div className="container">Loading...</div>
 return (
 <div className="container">
 <div className="detail">
 <img src={r.photoURL || '/placeholder.jpg'} alt={r.title}
 className="detail-img" />
 <div className="detail-body">
 <h1>{r.title}</h1>
 <p className="meta">By {r.author?.name} • {r.category} •⭐
 {r.avgRating || 0}</p>
 <div className="tabs">
 <button onClick={()=>setTab('ingredients')}
 className={tab==='ingredients'? 'tab active':'tab'}>Ingredients</button>
 <button onClick={()=>setTab('instructions')}
 className={tab==='instructions'? 'tab active':'tab'}>Instructions</button>
 </div>
 <div className="tab-content">
 {tab==='ingredients' ? (
 <ul>
 {r.ingredients.map((ing,i)=> (
 <li key={i}><label><input type="checkbox" checked={!!
 checked[i]} onChange={()=>setChecked(prev=>({...prev,[i]:!prev[i]}))} /> <span
 className={checked[i]? 'done':''}>{ing}</span></label></li>
 ))}
 </ul>
) : (
 <ol>
 {r.steps.map((s,i)=> (<li key={i}>{s}</li>))}
 </ol>
 )}
 </div>
 <div className="comments">
 <h3>Comments</h3>
 {r.comments.map((c,idx)=> (
 <div key={idx} className="comment"><strong>{c.user?.name ||
 'User'}</strong><p>{c.text}</p></div>
 ))}
 <div className="comment-form">
 <textarea value={comment}
 onChange={e=>setComment(e.target.value)} placeholder="Add a comment" />
 <button onClick={postComment} className="btn">Post</button>
 </div>
 </div>
 </div>
 </div>
 </div>
 )
 }
 