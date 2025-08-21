import React, { useEffect, useState } from 'react';
import axios from 'axios';

function OrderPage() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get('/api/products/').then(res => setProducts(res.data));
    axios.get('/api/orders/list/').then(res => setOrders(res.data));
  }, []);

  const updateQty = (productId, qty) => {
    setSelected(prev =>
      [...prev.filter(i => i.product !== productId), { product: productId, quantity: parseInt(qty) }]
    );
  };

  const placeOrder = () => {
    axios.post('/api/orders/', { items: selected })
      .then(() => alert('Order placed!'))
      .catch(() => alert('Error placing order'));
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Place Order</h1>
      <div className="grid gap-2">
        {products.map(p => (
          <div key={p.id} className="flex gap-2 items-center">
            <label className="w-40">{p.name}</label>
            <input
              type="number"
              min="0"
              className="border p-1 w-24"
              onChange={e => updateQty(p.id, e.target.value)}
            />
          </div>
        ))}
      </div>

      <button
        onClick={placeOrder}
        className="bg-blue-600 text-white px-4 py-2 mt-4 rounded"
      >
        Submit Order
      </button>

      <h2 className="text-lg font-semibold mt-8">Order History</h2>
      <ul className="list-disc pl-5">
        {orders.map(o => (
          <li key={o.id}>
            Order #{o.id} - {o.items.map(i => `${i.product} x${i.quantity}`).join(', ')}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default OrderPage;
