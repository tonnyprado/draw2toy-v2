import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../services/firebase";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const nav=useNavigate();
  async function submit(e){ e.preventDefault(); await signInWithEmailAndPassword(auth,email,password); nav("/solicitud"); }
  return (
    <form onSubmit={submit} className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <input className="input input-bordered w-full mb-3" placeholder="Correo" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="input input-bordered w-full mb-4" type="password" placeholder="Contraseña" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn btn-primary w-full mb-2">Entrar</button>
      <button type="button" className="btn btn-ghost w-full" onClick={()=>nav("/register")}>Crear cuenta</button>
    </form>
  );
}
