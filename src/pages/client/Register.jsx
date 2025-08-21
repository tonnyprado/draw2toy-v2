import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../../services/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const nav = useNavigate();
  async function submit(e){ e.preventDefault();
    const cred = await createUserWithEmailAndPassword(auth,email,password);
    await updateProfile(cred.user,{ displayName: name });
    await setDoc(doc(db,"users",cred.user.uid),{ name,email,role:"cliente",createdAt:serverTimestamp() });
    nav("/solicitud");
  }
  return (
    <form onSubmit={submit} className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Crear cuenta</h1>
      <input className="input input-bordered w-full mb-3" placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} />
      <input className="input input-bordered w-full mb-3" placeholder="Correo" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="input input-bordered w-full mb-4" type="password" placeholder="Contraseña" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn btn-primary w-full">Registrarme</button>
    </form>
  );
}
