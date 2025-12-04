
import { useCart } from '../context/CartContext';

export default function CartModal({ onClose }) {
  const { cart, removeFromCart } = useCart();
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white p-4 rounded-xl w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Carrinho</h2>
        {cart.length === 0 ? <p>Seu carrinho está vazio.</p> :
          cart.map((item, i) => (
            <div key={i} className="flex justify-between mb-2">
              <span>{item.name} - R$ {item.price}</span>
              <button onClick={() => removeFromCart(i)}>Remover</button>
            </div>
          ))
        }
        <button className="mt-4 w-full bg-amber-600 text-white p-2 rounded" onClick={onClose}>Fechar</button>
      </div>
    </div>
  );
}
