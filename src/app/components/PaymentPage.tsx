import { useState } from "react";
import { useNavigate } from "react-router";
import { CreditCard, Smartphone, Banknote, CheckCircle, Printer, ShoppingCart } from "lucide-react";

type PaymentMethod = "cash" | "qris" | "card" | null;
type ViewState = "payment" | "success";

export function PaymentPage() {
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(null);
  const [amountTendered, setAmountTendered] = useState("");
  const [viewState, setViewState] = useState<ViewState>("payment");
  const navigate = useNavigate();

  const totalAmount = 125.47;
  const tenderedAmount = parseFloat(amountTendered) || 0;
  const changeAmount = Math.max(0, tenderedAmount - totalAmount);

  const handleConfirmPayment = () => {
    if (selectedPayment) {
      setViewState("success");
    }
  };

  const handleNewOrder = () => {
    navigate("/cashier");
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Dimmed Background - Cashier Interface */}
      <div className="absolute inset-0 bg-[#f5f6fa] opacity-40 blur-sm">
        <div className="flex h-full">
          {/* Dimmed Sidebar */}
          <div className="w-20 bg-[#1a2332]"></div>
          {/* Dimmed Content */}
          <div className="flex-1"></div>
          {/* Dimmed Cart */}
          <div className="w-96 bg-white border-l border-gray-200"></div>
        </div>
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* Payment Modal */}
      {viewState === "payment" && (
        <div className="relative z-10 flex items-center justify-center h-full p-6">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-6">
              <h2 className="text-white">Select Payment Method</h2>
              <p className="text-blue-100">Choose how you'd like to complete this transaction</p>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Payment Method Options */}
              <div className="grid grid-cols-3 gap-4">
                <PaymentMethodCard
                  icon={<Banknote size={32} />}
                  label="Cash"
                  selected={selectedPayment === "cash"}
                  onClick={() => setSelectedPayment("cash")}
                />
                <PaymentMethodCard
                  icon={<Smartphone size={32} />}
                  label="QRIS / Digital Wallet"
                  selected={selectedPayment === "qris"}
                  onClick={() => setSelectedPayment("qris")}
                />
                <PaymentMethodCard
                  icon={<CreditCard size={32} />}
                  label="Debit Card"
                  selected={selectedPayment === "card"}
                  onClick={() => setSelectedPayment("card")}
                />
              </div>

              {/* Amount Section */}
              <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                <div className="text-center">
                  <p className="text-gray-600 mb-2">Amount to Pay</p>
                  <p className="text-gray-900">${totalAmount.toFixed(2)}</p>
                </div>

                {/* Amount Tendered (only for cash) */}
                {selectedPayment === "cash" && (
                  <>
                    <div>
                      <label className="block text-gray-700 mb-2">Amount Tendered</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                        <input
                          type="number"
                          value={amountTendered}
                          onChange={(e) => setAmountTendered(e.target.value)}
                          placeholder="0.00"
                          step="0.01"
                          className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    {/* Quick Amount Buttons */}
                    <div className="grid grid-cols-4 gap-2">
                      {[50, 100, 150, 200].map((amount) => (
                        <button
                          key={amount}
                          onClick={() => setAmountTendered(amount.toString())}
                          className="py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700"
                        >
                          ${amount}
                        </button>
                      ))}
                    </div>

                    {/* Change Display */}
                    {tenderedAmount > 0 && (
                      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                        <span className="text-gray-700">Change</span>
                        <span className={`${changeAmount >= 0 ? "text-green-600" : "text-red-600"}`}>
                          ${changeAmount.toFixed(2)}
                        </span>
                      </div>
                    )}
                  </>
                )}

                {/* Digital Payment Info */}
                {selectedPayment === "qris" && (
                  <div className="text-center py-4">
                    <div className="w-48 h-48 mx-auto bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center mb-3">
                      <div className="text-gray-400">
                        <Smartphone size={64} />
                        <p className="mt-2">QR Code Here</p>
                      </div>
                    </div>
                    <p className="text-gray-600">Scan QR code with your payment app</p>
                  </div>
                )}

                {selectedPayment === "card" && (
                  <div className="text-center py-4">
                    <CreditCard size={64} className="mx-auto text-gray-400 mb-3" />
                    <p className="text-gray-600">Insert or tap card on terminal</p>
                    <p className="text-gray-500 mt-2">Waiting for card...</p>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-gray-50 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => navigate("/cashier")}
                className="flex-1 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmPayment}
                disabled={!selectedPayment || (selectedPayment === "cash" && tenderedAmount < totalAmount)}
                className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {viewState === "success" && (
        <div className="relative z-10 flex items-center justify-center h-full p-6">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            {/* Success Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-8 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4">
                <CheckCircle size={48} className="text-green-500" />
              </div>
              <h2 className="text-white mb-2">Transaction Completed!</h2>
              <p className="text-green-100">Payment processed successfully</p>
            </div>

            {/* Receipt Details */}
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Order #</span>
                  <span className="text-gray-900">12345</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Date</span>
                  <span className="text-gray-900">June 6, 2026</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Time</span>
                  <span className="text-gray-900">14:32 PM</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Payment Method</span>
                  <span className="text-gray-900 capitalize">{selectedPayment}</span>
                </div>
                <div className="flex justify-between text-gray-600 pt-3 border-t border-gray-200">
                  <span>Total Paid</span>
                  <span className="text-gray-900">${totalAmount.toFixed(2)}</span>
                </div>
                {selectedPayment === "cash" && changeAmount > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Change</span>
                    <span className="text-green-600">${changeAmount.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-6 bg-gray-50 border-t border-gray-200 space-y-3">
              <button className="w-full py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                <Printer size={20} />
                Print Receipt
              </button>
              <button
                onClick={handleNewOrder}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                New Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PaymentMethodCard({
  icon,
  label,
  selected,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`p-6 rounded-xl border-2 transition-all ${
        selected
          ? "border-blue-500 bg-blue-50 shadow-lg shadow-blue-500/20"
          : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
      }`}
    >
      <div className={`${selected ? "text-blue-500" : "text-gray-600"} mb-3 flex justify-center`}>
        {icon}
      </div>
      <p className={`text-center ${selected ? "text-blue-700" : "text-gray-700"}`}>{label}</p>
    </button>
  );
}
