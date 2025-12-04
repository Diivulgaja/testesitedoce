
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const total = cart.reduce((sum, i) => sum + Number(i.price), 0);

  const enviarPedido = () => {
    alert('Pedido enviado!');
    clearCart();
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Finalizar Pedido</h1>
      {cart.map((i, idx) => (
        <p key={idx}>{i.name} — R$ {i.price}</p>
      ))}
      <h2 className="mt-4 font-bold">Total: R$ {total}</h2>
      <button className="mt-4 bg-green-600 text-white p-2 rounded" onClick={enviarPedido}>Enviar Pedido (PIX)</button>
    </div>
  );
}
