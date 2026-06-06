import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, Filter, ShoppingCart, Package, History, Settings, Trash2, Plus, Minus, Tag } from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
}

const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: "Chicken Burger", price: 12.99, stock: 25, category: "Food" },
  { id: 2, name: "Beef Burger", price: 14.99, stock: 18, category: "Food" },
  { id: 3, name: "Veggie Burger", price: 10.99, stock: 30, category: "Food" },
  { id: 4, name: "Coca Cola", price: 2.99, stock: 50, category: "Beverages" },
  { id: 5, name: "Orange Juice", price: 3.99, stock: 35, category: "Beverages" },
  { id: 6, name: "Iced Coffee", price: 4.99, stock: 28, category: "Beverages" },
  { id: 7, name: "Potato Chips", price: 3.49, stock: 45, category: "Snacks" },
  { id: 8, name: "Chocolate Bar", price: 2.49, stock: 60, category: "Snacks" },
  { id: 9, name: "Cookies", price: 4.49, stock: 38, category: "Snacks" },
];

const CATEGORIES = ["All", "Food", "Beverages", "Snacks"];

export function CashierPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const navigate = useNavigate();

  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Product) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { id: product.id, name: product.name, price: product.price, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className="flex h-screen bg-[#f5f6fa] overflow-hidden">
      {/* LEFT SIDEBAR - Navigation */}
      <div className="w-20 bg-[#1a2332] flex flex-col items-center py-6 space-y-6">
        {/* Logo */}
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
          <ShoppingCart className="text-white" size={24} />
        </div>

        {/* Navigation Items */}
        <div className="flex-1 flex flex-col space-y-4">
          <NavItem icon={<ShoppingCart size={24} />} label="Cashier" active />
          <NavItem icon={<Package size={24} />} label="Products" />
          <NavItem icon={<History size={24} />} label="History" />
        </div>

        {/* Settings at bottom */}
        <NavItem icon={<Settings size={24} />} label="Settings" />
      </div>

      {/* CENTER - Product Catalog */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="p-2.5 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
              <Filter size={20} className="text-gray-600" />
            </button>
          </div>

          {/* Category Pills */}
          <div className="flex gap-2 mt-4">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedCategory === category
                    ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-3 gap-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-lg transition-shadow"
              >
                {/* Product Image Placeholder */}
                <div className="w-full h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-3 flex items-center justify-center">
                  <Package size={40} className="text-gray-400" />
                </div>

                <h3 className="text-gray-800 mb-1">{product.name}</h3>
                <p className="text-blue-600 mb-2">${product.price.toFixed(2)}</p>
                <p className="text-gray-500 mb-3">Stock: {product.stock}</p>

                <button
                  onClick={() => addToCart(product)}
                  className="w-full py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all shadow-md shadow-green-500/30 flex items-center justify-center gap-2"
                >
                  <Plus size={18} />
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDEBAR - Cart */}
      <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
        {/* Cart Header */}
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-gray-800">Current Order</h2>
          <p className="text-gray-500">Table #12</p>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <ShoppingCart size={48} className="mb-2 opacity-50" />
              <p>No items in cart</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="bg-gray-50 rounded-lg p-3 flex items-center gap-3">
                <div className="flex-1">
                  <p className="text-gray-800">{item.name}</p>
                  <p className="text-blue-600">${item.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-8 h-8 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors flex items-center justify-center"
                  >
                    <Minus size={16} className="text-gray-700" />
                  </button>
                  <span className="w-8 text-center text-gray-800">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-8 h-8 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors flex items-center justify-center"
                  >
                    <Plus size={16} className="text-gray-700" />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer */}
        <div className="p-4 border-t border-gray-200 space-y-4">
          {/* Coupon Input */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Coupon code"
                className="w-full pl-10 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
              Apply
            </button>
          </div>

          {/* Price Breakdown */}
          <div className="space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-800 pt-2 border-t border-gray-200">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Proceed Button */}
          <button
            onClick={() => navigate("/payment")}
            disabled={cart.length === 0}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div
      className={`relative w-14 h-14 flex items-center justify-center rounded-xl cursor-pointer transition-all group ${
        active ? "bg-blue-500 text-white" : "text-gray-400 hover:text-white hover:bg-[#2a3442]"
      }`}
    >
      {icon}
      <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity">
        {label}
      </div>
    </div>
  );
}
