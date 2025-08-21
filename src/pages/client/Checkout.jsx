import { useLocation, useNavigate } from "react-router-dom";
import { auth } from "../../services/firebase";
import { createOrder } from "../../services/ordersService";

export default function Checkout(){
  const { state } = useLocation();
  const nav = useNavigate();
  const total = state?.total || 0;
  const peluches = state?.peluches || [];

  async function pay(){
    alert("Pago simulado OK");
    await createOrder({
      userId: auth.currentUser?.uid || null,
      customerEmail: auth.currentUser?.email || null,
      items: peluches.map(p=>({ name:p.nombre, size:p.tamaño, price:p.precio, imageUrl:p.imageUrl||null })),
      total
    });
    nav("/pedido");
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Pago</h1>
      <p className="text-xl mb-4">Total a pagar: ${total}</p>
      <div className="space-y-3 max-w-sm">
        <button className="btn btn-primary w-full" onClick={pay}>Pagar con Tarjeta</button>
        <button className="btn btn-secondary w-full" onClick={pay}>Pagar con MercadoPago</button>
        <button className="btn btn-accent w-full" onClick={pay}>Pago en tienda (QR)</button>
      </div>
    </div>
  );
}
