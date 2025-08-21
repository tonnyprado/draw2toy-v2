import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../../services/firebase";
import { doc, getDoc, onSnapshot } from "firebase/firestore";

/**
 * Status.jsx
 * - Lee el orderId desde: 1) params (/pedido/:id) o 2) location.state.orderId
 * - Verifica sesión (opcional: si no hay usuario, te manda a /login)
 * - Se suscribe en tiempo real al documento orders/{orderId}
 * - Muestra barra de progreso según el estado
 * - Estados esperados (ejemplo): "Recibido" | "En preparación" | "En camino" | "Entregado"
 */
const Status = () => {
  const navigate = useNavigate();
  const { id: paramId } = useParams();
  const location = useLocation();
  const orderId = paramId || location.state?.orderId || null;

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Verificar sesión (si quieres que solo usuarios logueados vean esto)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate("/login", { replace: true, state: { from: "/pedido" } });
      }
    });
    return () => unsub();
  }, [navigate]);

  // Validar que exista orderId
  useEffect(() => {
    if (!orderId) {
      setError("No se recibió el identificador del pedido.");
      setLoading(false);
    }
  }, [orderId]);

  // Suscribir al documento del pedido
  useEffect(() => {
    if (!orderId) return;
    const ref = doc(db, "orders", orderId);
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (!snap.exists()) {
          setError("El pedido no existe o fue eliminado.");
          setOrder(null);
        } else {
          setOrder({ id: snap.id, ...snap.data() });
          setError("");
        }
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError("No se pudo cargar el pedido.");
        setLoading(false);
      }
    );
    return () => unsub();
  }, [orderId]);

  const steps = ["Recibido", "En preparación", "En camino", "Entregado"];

  const progressPct = useMemo(() => {
    const idx = steps.findIndex((s) => s.toLowerCase() === (order?.status || "").toLowerCase());
    if (idx < 0) return 0;
    const pct = ((idx + 1) / steps.length) * 100;
    return Math.min(100, Math.max(0, pct));
  }, [order?.status]);

  if (loading) {
    return (
      <div className="px-8 py-12">
        <h1 className="text-2xl font-semibold">Cargando estado…</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-8 py-12">
        <h1 className="text-2xl font-semibold">Estado de tu pedido</h1>
        <p className="mt-4 text-red-600">{error}</p>
        <button className="btn btn-outline mt-4" onClick={() => navigate("/")}>Volver al inicio</button>
      </div>
    );
  }

  return (
    <div className="px-8 py-12 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Estado de tu pedido</h1>
      <p className="text-sm text-neutral-600 mb-6">ID: {order?.id}</p>

      <p className="text-xl mb-4">
        Estado actual: <span className="font-bold">{order?.status || "Sin estado"}</span>
      </p>

      <div className="w-full bg-gray-200 h-3 rounded-full mb-2">
        <div
          className="h-3 rounded-full bg-green-500 transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-neutral-600 mb-6">
        {steps.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>

      {Array.isArray(order?.items) && order.items.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Artículos</h2>
          <ul className="list-disc ml-5 space-y-1">
            {order.items.map((it, idx) => (
              <li key={idx}>{it.name ? `${it.name} x${it.qty || 1}` : JSON.stringify(it)}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-center justify-between">
        <p className="text-lg"><strong>Total:</strong> ${Number(order?.total || 0).toFixed(2)}</p>
        <p className="text-sm text-neutral-600">Método: {order?.paymentMethod || "—"}</p>
      </div>

      <button className="btn btn-outline mt-8" onClick={() => navigate("/")}>Seguir comprando</button>
    </div>
  );
};

export default Status;
