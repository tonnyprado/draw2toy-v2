import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { uploadDrawing } from "../../services/storageService";

export default function SolicitudJuguete(){
  const [peluches,setPeluches]=useState([]);
  const nav=useNavigate();

  function handleFileChange(e){
    const files = Array.from(e.target.files);
    const newItems = files.map(file => ({ id:crypto.randomUUID(), file, nombre:"", tamaño:"Pequeño", precio:300 }));
    setPeluches(prev=>[...prev, ...newItems]);
  }
  function handleNombre(id,v){ setPeluches(p=>p.map(x=>x.id===id?{...x,nombre:v}:x)); }
  function handleTamaño(id,t){
    setPeluches(p=>p.map(x=>x.id===id?{...x,tamaño:t,precio:t==="Mediano"?500:t==="Grande"?700:300}:x));
  }
  const total = peluches.reduce((s,p)=>s+p.precio,0);

  async function proceed(){
    // sube archivos y obtiene URLs
    const withUrls = [];
    for(const p of peluches){
      const imageUrl = await uploadDrawing(p.file);
      withUrls.push({ ...p, imageUrl });
    }
    nav("/checkout", { state: { total, peluches: withUrls }});
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Solicitud de Peluche</h1>
      <input type="file" multiple accept="image/*" onChange={handleFileChange} className="file-input file-input-bordered mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {peluches.map(p=>(
          <div key={p.id} className="card bg-white shadow-md p-4">
            <img src={URL.createObjectURL(p.file)} className="w-full h-48 object-contain mb-4" />
            <input className="input input-bordered w-full mb-2" placeholder="Nombre" value={p.nombre} onChange={e=>handleNombre(p.id,e.target.value)} />
            <select className="select select-bordered w-full mb-2" value={p.tamaño} onChange={e=>handleTamaño(p.id,e.target.value)}>
              <option>Pequeño</option><option>Mediano</option><option>Grande</option>
            </select>
            <p className="font-bold">Precio: ${p.precio}</p>
          </div>
        ))}
      </div>
      {peluches.length>0 && (
        <div className="mt-6 flex justify-between items-center">
          <p className="text-xl font-bold">Total: ${total}</p>
          <button className="btn btn-primary" onClick={proceed}>Proceder al pago</button>
        </div>
      )}
    </div>
  );
}
