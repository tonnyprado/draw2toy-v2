import { db } from "./firebase";
import { addDoc, collection, onSnapshot, orderBy, query, updateDoc, doc, serverTimestamp } from "firebase/firestore";

export async function createOrder({ userId, customerEmail, items, total }) {
  return addDoc(collection(db, "orders"), {
    userId, customerEmail, items, total,
    status: "Pagado",
    createdAt: serverTimestamp(),
  });
}

export function subscribeOrders(callback) {
  const q = query(collection(db, "orders"), orderBy("createdAt","desc"));
  return onSnapshot(q, snap => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}

export function updateOrderStatus(orderId, status) {
  return updateDoc(doc(db, "orders", orderId), { status });
}
