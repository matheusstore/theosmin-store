import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

const products = [
  { name: "iPhone X", price: 1499, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone XR", price: 1799, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone XS", price: 1899, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone XS Max", price: 2099, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 11", price: 2299, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 11 Pro", price: 2599, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 11 Pro Max", price: 2799, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 12", price: 2999, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 12 Mini", price: 2899, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 12 Pro", price: 3399, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 12 Pro Max", price: 3699, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 13", price: 3799, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 13 Mini", price: 3599, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 13 Pro", price: 4299, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 13 Pro Max", price: 4599, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 14", price: 4799, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 14 Plus", price: 4999, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 14 Pro", price: 5499, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 14 Pro Max", price: 5899, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 15", price: 5999, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 15 Plus", price: 6299, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 15 Pro", price: 6999, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 15 Pro Max", price: 7499, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 16", price: 7999, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 16 Plus", price: 8299, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 16 Pro", price: 8999, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 16 Pro Max", price: 9499, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 17", price: 9999, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 17 Plus", price: 10499, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 17 Pro", price: 11299, image: "https://via.placeholder.com/200x300" },
  { name: "iPhone 17 Pro Max", price: 11999, image: "https://via.placeholder.com/200x300" }
];

export default function TheosminStore() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleCheckout = (method) => {
    alert(`Pagamento via ${method} integrado com sucesso! (Simulação)`);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="flex justify-between items-center p-4 md:p-6 border-b border-yellow-600 sticky top-0 bg-black z-50">
        <h1 className="text-2xl md:text-3xl font-bold text-yellow-500">THEOSMIN</h1>
        <div className="flex items-center gap-4">
          <div className="text-sm">{cart.length} itens</div>
          <ShoppingCart className="text-yellow-500" />
        </div>
      </header>

      <section className="text-center py-12 px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-yellow-500 mb-4"
        >
          Linha Completa de iPhones
        </motion.h2>
        <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          Tecnologia premium com design sofisticado.
        </p>
      </section>

      <div className="flex justify-center px-4 mb-8">
        <Input
          placeholder="Buscar modelo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-md bg-black border-yellow-500 text-white rounded-2xl"
        />
      </div>

      <section className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 px-4 md:px-6 pb-12">
        {filteredProducts.map((product, index) => (
          <Card key={index} className="bg-zinc-900 border border-yellow-600 rounded-2xl shadow-lg">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <img src={product.image} alt={product.name} className="h-40 object-contain mb-4" />
              <h3 className="text-sm md:text-lg font-semibold text-yellow-500 mb-2">
                {product.name}
              </h3>
              <p className="text-gray-300 mb-2">R$ {product.price.toLocaleString()}</p>
              <Button
                onClick={() => addToCart(product)}
                className="bg-yellow-500 text-black hover:bg-yellow-400 rounded-2xl w-full"
              >
                Adicionar
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="bg-zinc-950 border-t border-yellow-600 p-6">
        <h2 className="text-xl font-bold text-yellow-500 mb-4">Carrinho</h2>
        {cart.length === 0 && <p className="text-gray-400">Seu carrinho está vazio.</p>}
        {cart.map((item, index) => (
          <div key={index} className="flex justify-between items-center mb-2">
            <span>{item.name}</span>
            <div className="flex items-center gap-2">
              <span>R$ {item.price.toLocaleString()}</span>
              <Trash2 className="cursor-pointer text-red-500" onClick={() => removeFromCart(index)} />
            </div>
          </div>
        ))}
        {cart.length > 0 && (
          <>
            <div className="mt-4 font-bold">Total: R$ {total.toLocaleString()}</div>
            <div className="flex gap-4 mt-4 flex-wrap">
              <Button className="bg-green-500 text-black" onClick={() => handleCheckout("Pix")}>Pagar com Pix</Button>
              <Button className="bg-blue-500 text-white" onClick={() => handleCheckout("Cartão")}>Pagar com Cartão</Button>
            </div>
          </>
        )}
      </section>

      <footer className="text-center py-6 border-t border-yellow-600 text-gray-500 text-sm">
        © {new Date().getFullYear()} THEOSMIN - Loja Oficial
      </footer>
    </div>
  );
}
