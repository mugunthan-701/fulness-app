"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

/* ───── Payment method type ───── */
type PaymentMethod = "upi" | "card" | "cod" | "netbanking";

/* ───── Bank list ───── */
const BANKS = [
  "State Bank of India",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra",
  "Bank of Baroda",
  "Punjab National Bank",
  "IndusInd Bank",
];

/* ───── UPI apps for quick-select ───── */
const UPI_APPS = [
  { name: "Google Pay", icon: "📱" },
  { name: "PhonePe", icon: "📲" },
  { name: "Paytm", icon: "💰" },
  { name: "BHIM", icon: "🏦" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalItems, totalPrice, totalSavings, clearCart } = useCart();
  const deliveryFee = totalPrice >= 499 ? 0 : 49;
  const grandTotal = totalPrice + deliveryFee;

  /* ─── Form state ─── */
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  /* ─── Payment state ─── */
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [selectedBank, setSelectedBank] = useState("");

  /* ─── Processing state ─── */
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState<1 | 2>(1); // 1 = address, 2 = payment

  /* Redirect if cart is empty */
  useEffect(() => {
    if (items.length === 0) {
      router.push("/cart");
    }
  }, [items.length, router]);

  /* ─── Helpers ─── */
  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits;
  };

  /* ─── Validation ─── */
  const validateAddress = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10)
      errs.phone = "Valid phone required";
    if (!address.trim()) errs.address = "Address is required";
    if (!city.trim()) errs.city = "City is required";
    if (!state.trim()) errs.state = "State is required";
    if (!pincode.trim() || pincode.replace(/\D/g, "").length < 6)
      errs.pincode = "Valid 6-digit pincode required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePayment = () => {
    const errs: Record<string, string> = {};
    if (paymentMethod === "upi") {
      if (!upiId.trim() || !upiId.includes("@"))
        errs.upiId = "Enter a valid UPI ID (e.g. name@upi)";
    }
    if (paymentMethod === "card") {
      if (cardNumber.replace(/\s/g, "").length < 16)
        errs.cardNumber = "Enter a valid 16-digit card number";
      if (!cardExpiry.includes("/") || cardExpiry.length < 5)
        errs.cardExpiry = "Enter valid expiry (MM/YY)";
      if (cardCvv.length < 3) errs.cardCvv = "Enter valid CVV";
      if (!cardName.trim()) errs.cardName = "Cardholder name required";
    }
    if (paymentMethod === "netbanking") {
      if (!selectedBank) errs.bank = "Select a bank";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  /* ─── Submit ─── */
  const handlePlaceOrder = async () => {
    if (!validatePayment()) return;
    setProcessing(true);

    // Simulate payment processing
    await new Promise((res) => setTimeout(res, 2000));

    // Generate order ID
    const orderId = "FUL-" + Date.now().toString(36).toUpperCase();

    // Store order info for confirmation page
    const orderData = {
      orderId,
      items: items.map((i) => ({
        name: i.product.name,
        qty: i.quantity,
        price: i.product.price,
      })),
      totalPrice,
      deliveryFee,
      grandTotal,
      address: { name, email, phone, address, city, state, pincode },
      paymentMethod,
      placedAt: new Date().toISOString(),
    };
    localStorage.setItem("fulness-last-order", JSON.stringify(orderData));

    clearCart();
    router.push("/checkout/success");
  };

  if (items.length === 0) return null;

  return (
    <div className="min-h-screen bg-[var(--bg-dark)]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-1">
            <span className="handwritten text-[32px] text-[var(--bg-cream)]">
              ful<span className="text-[var(--green-light)]">ness</span>
            </span>
          </Link>
          <Link
            href="/cart"
            className="text-sm text-white/50 hover:text-white transition flex items-center gap-1"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Cart
          </Link>
        </div>
      </header>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* ─── Stepper ─── */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {[
            { num: 1, label: "Shipping" },
            { num: 2, label: "Payment" },
          ].map((s) => (
            <div key={s.num} className="flex items-center gap-2">
              <button
                onClick={() => s.num === 1 && setStep(1)}
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  step >= s.num
                    ? "bg-[var(--green-primary)] text-white"
                    : "bg-white/[0.06] text-white/30"
                }`}
              >
                {step > s.num ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  s.num
                )}
              </button>
              <span
                className={`text-sm hidden sm:inline ${
                  step >= s.num ? "text-[var(--bg-cream)]" : "text-white/30"
                }`}
              >
                {s.label}
              </span>
              {s.num === 1 && (
                <div className="w-16 sm:w-24 h-px bg-white/10 mx-2" />
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* ─── Left — Form ─── */}
          <div className="flex-1">
            {/* Step 1: Shipping */}
            {step === 1 && (
              <div className="rounded-2xl bg-[var(--bg-dark-2)] border border-white/[0.06] p-6 sm:p-8">
                <h2 className="handwritten text-2xl text-[var(--bg-cream)] mb-6 flex items-center gap-2">
                  <span>📦</span> Shipping Address
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className={`w-full bg-white/[0.04] border ${
                        errors.name ? "border-red-400" : "border-white/[0.08]"
                      } rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm`}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className={`w-full bg-white/[0.04] border ${
                        errors.phone ? "border-red-400" : "border-white/[0.08]"
                      } rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm`}
                    />
                    {errors.phone && (
                      <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>

                  {/* Address */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Flat 201, Green Valley Apartments, MG Road"
                      className={`w-full bg-white/[0.04] border ${
                        errors.address ? "border-red-400" : "border-white/[0.08]"
                      } rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm`}
                    />
                    {errors.address && (
                      <p className="text-red-400 text-xs mt-1">{errors.address}</p>
                    )}
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">
                      City *
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Bangalore"
                      className={`w-full bg-white/[0.04] border ${
                        errors.city ? "border-red-400" : "border-white/[0.08]"
                      } rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm`}
                    />
                    {errors.city && (
                      <p className="text-red-400 text-xs mt-1">{errors.city}</p>
                    )}
                  </div>

                  {/* State */}
                  <div>
                    <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">
                      State *
                    </label>
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="Karnataka"
                      className={`w-full bg-white/[0.04] border ${
                        errors.state ? "border-red-400" : "border-white/[0.08]"
                      } rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm`}
                    />
                    {errors.state && (
                      <p className="text-red-400 text-xs mt-1">{errors.state}</p>
                    )}
                  </div>

                  {/* Pincode */}
                  <div>
                    <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      placeholder="560001"
                      className={`w-full bg-white/[0.04] border ${
                        errors.pincode ? "border-red-400" : "border-white/[0.08]"
                      } rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm`}
                    />
                    {errors.pincode && (
                      <p className="text-red-400 text-xs mt-1">{errors.pincode}</p>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (validateAddress()) {
                      setStep(2);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  className="w-full mt-8 bg-[var(--green-primary)] hover:bg-[var(--green-light)] hover:text-[var(--bg-dark)] text-white font-bold py-3.5 rounded-full transition-all active:scale-[0.98] text-sm"
                >
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="space-y-6">
                {/* Shipping summary */}
                <div className="rounded-2xl bg-[var(--bg-dark-2)] border border-white/[0.06] p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-white/40 uppercase tracking-wider">Delivering to</span>
                    <button
                      onClick={() => setStep(1)}
                      className="text-xs text-[var(--green-light)] hover:underline"
                    >
                      Change
                    </button>
                  </div>
                  <p className="text-sm text-[var(--bg-cream)] font-medium">{name}</p>
                  <p className="text-xs text-white/40 mt-0.5">
                    {address}, {city}, {state} — {pincode}
                  </p>
                  <p className="text-xs text-white/30 mt-0.5">{phone}</p>
                </div>

                {/* Payment methods */}
                <div className="rounded-2xl bg-[var(--bg-dark-2)] border border-white/[0.06] p-6 sm:p-8">
                  <h2 className="handwritten text-2xl text-[var(--bg-cream)] mb-6 flex items-center gap-2">
                    <span>💳</span> Payment Method
                  </h2>

                  {/* Method selector */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {(
                      [
                        { id: "upi" as const, label: "UPI", icon: "📱", desc: "GPay, PhonePe" },
                        { id: "card" as const, label: "Card", icon: "💳", desc: "Credit / Debit" },
                        { id: "netbanking" as const, label: "Net Banking", icon: "🏦", desc: "All Banks" },
                        { id: "cod" as const, label: "COD", icon: "💵", desc: "Pay on delivery" },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        onClick={() => {
                          setPaymentMethod(m.id);
                          setErrors({});
                        }}
                        className={`relative flex flex-col items-center gap-1.5 p-4 rounded-xl border-2 transition-all ${
                          paymentMethod === m.id
                            ? "border-[var(--green-primary)] bg-[var(--green-primary)]/10"
                            : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]"
                        }`}
                      >
                        <span className="text-2xl">{m.icon}</span>
                        <span className="text-sm font-semibold text-[var(--bg-cream)]">
                          {m.label}
                        </span>
                        <span className="text-[10px] text-white/30">{m.desc}</span>
                        {paymentMethod === m.id && (
                          <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[var(--green-primary)] flex items-center justify-center">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* UPI form */}
                  {paymentMethod === "upi" && (
                    <div className="space-y-4">
                      {/* Quick UPI apps */}
                      <div>
                        <p className="text-xs text-white/40 mb-3">Pay using UPI app</p>
                        <div className="flex flex-wrap gap-3">
                          {UPI_APPS.map((app) => (
                            <button
                              key={app.name}
                              onClick={() => setUpiId("")}
                              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] hover:border-[var(--green-primary)] transition text-sm text-white/60 hover:text-white"
                            >
                              <span>{app.icon}</span>
                              <span>{app.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-white/[0.06]" />
                        <span className="text-xs text-white/20">or enter UPI ID</span>
                        <div className="flex-1 h-px bg-white/[0.06]" />
                      </div>

                      <div>
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="yourname@upi"
                          className={`w-full bg-white/[0.04] border ${
                            errors.upiId ? "border-red-400" : "border-white/[0.08]"
                          } rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm`}
                        />
                        {errors.upiId && (
                          <p className="text-red-400 text-xs mt-1">{errors.upiId}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Card form */}
                  {paymentMethod === "card" && (
                    <div className="space-y-4">
                      {/* Card preview */}
                      <div className="relative rounded-2xl bg-gradient-to-br from-[#1a2e12] to-[#0d1a08] p-6 overflow-hidden border border-white/[0.08]">
                        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[var(--green-primary)]/10 -mr-10 -mt-10" />
                        <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-[var(--green-light)]/5 -ml-8 -mb-8" />
                        <p className="text-xs text-white/30 mb-6 uppercase tracking-widest">
                          {cardNumber.startsWith("4") ? "VISA" : cardNumber.startsWith("5") ? "MASTERCARD" : "CARD"}
                        </p>
                        <p className="text-lg tracking-[0.2em] text-[var(--bg-cream)] font-mono mb-6">
                          {cardNumber || "•••• •••• •••• ••••"}
                        </p>
                        <div className="flex justify-between text-xs">
                          <div>
                            <p className="text-white/30 uppercase text-[10px]">Cardholder</p>
                            <p className="text-[var(--bg-cream)] mt-0.5">
                              {cardName || "YOUR NAME"}
                            </p>
                          </div>
                          <div>
                            <p className="text-white/30 uppercase text-[10px]">Expires</p>
                            <p className="text-[var(--bg-cream)] mt-0.5">
                              {cardExpiry || "MM/YY"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Card fields */}
                      <div>
                        <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">
                          Card Number *
                        </label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          className={`w-full bg-white/[0.04] border ${
                            errors.cardNumber ? "border-red-400" : "border-white/[0.08]"
                          } rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm font-mono tracking-wider`}
                        />
                        {errors.cardNumber && (
                          <p className="text-red-400 text-xs mt-1">{errors.cardNumber}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">
                          Cardholder Name *
                        </label>
                        <input
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value.toUpperCase())}
                          placeholder="JOHN DOE"
                          className={`w-full bg-white/[0.04] border ${
                            errors.cardName ? "border-red-400" : "border-white/[0.08]"
                          } rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm uppercase tracking-wider`}
                        />
                        {errors.cardName && (
                          <p className="text-red-400 text-xs mt-1">{errors.cardName}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">
                            Expiry *
                          </label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                            placeholder="MM/YY"
                            maxLength={5}
                            className={`w-full bg-white/[0.04] border ${
                              errors.cardExpiry ? "border-red-400" : "border-white/[0.08]"
                            } rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm font-mono`}
                          />
                          {errors.cardExpiry && (
                            <p className="text-red-400 text-xs mt-1">{errors.cardExpiry}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">
                            CVV *
                          </label>
                          <input
                            type="password"
                            value={cardCvv}
                            onChange={(e) =>
                              setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
                            }
                            placeholder="•••"
                            maxLength={4}
                            className={`w-full bg-white/[0.04] border ${
                              errors.cardCvv ? "border-red-400" : "border-white/[0.08]"
                            } rounded-xl px-4 py-3 text-[var(--bg-cream)] placeholder:text-white/20 focus:outline-none focus:border-[var(--green-primary)] transition text-sm font-mono tracking-widest`}
                          />
                          {errors.cardCvv && (
                            <p className="text-red-400 text-xs mt-1">{errors.cardCvv}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Net Banking */}
                  {paymentMethod === "netbanking" && (
                    <div className="space-y-3">
                      <p className="text-xs text-white/40 mb-2">Select your bank</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {BANKS.map((bank) => (
                          <button
                            key={bank}
                            onClick={() => {
                              setSelectedBank(bank);
                              setErrors({});
                            }}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all text-left ${
                              selectedBank === bank
                                ? "border-[var(--green-primary)] bg-[var(--green-primary)]/10"
                                : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]"
                            }`}
                          >
                            <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-sm">
                              🏦
                            </div>
                            <span className="text-sm text-[var(--bg-cream)]">{bank}</span>
                            {selectedBank === bank && (
                              <svg className="ml-auto" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--green-light)" strokeWidth="3" strokeLinecap="round">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            )}
                          </button>
                        ))}
                      </div>
                      {errors.bank && (
                        <p className="text-red-400 text-xs mt-1">{errors.bank}</p>
                      )}
                    </div>
                  )}

                  {/* COD */}
                  {paymentMethod === "cod" && (
                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl mt-0.5">💵</span>
                        <div>
                          <h4 className="text-sm font-semibold text-[var(--bg-cream)] mb-1">
                            Cash on Delivery
                          </h4>
                          <p className="text-xs text-white/40 leading-relaxed">
                            Pay with cash when your order is delivered. Please keep exact change of{" "}
                            <span className="text-[var(--bg-cream)] font-semibold">₹{grandTotal}</span>{" "}
                            ready.
                          </p>
                          <div className="flex items-center gap-2 mt-3 text-xs text-white/30">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--green-light)" strokeWidth="2">
                              <circle cx="12" cy="12" r="10" />
                              <path d="M12 16v-4M12 8h.01" />
                            </svg>
                            <span>
                              An additional ₹20 COD fee may apply. Our delivery partner will
                              collect the payment.
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Place Order button */}
                  <button
                    onClick={handlePlaceOrder}
                    disabled={processing}
                    className={`w-full mt-8 font-bold py-4 rounded-full transition-all text-sm flex items-center justify-center gap-2 ${
                      processing
                        ? "bg-white/10 text-white/30 cursor-not-allowed"
                        : "bg-[var(--green-primary)] hover:bg-[var(--green-light)] hover:text-[var(--bg-dark)] text-white active:scale-[0.98]"
                    }`}
                  >
                    {processing ? (
                      <>
                        <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.3" />
                          <path d="M12 2a10 10 0 019.95 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        Processing Payment…
                      </>
                    ) : (
                      <>
                        {paymentMethod === "cod" ? "Place Order (COD)" : `Pay ₹${grandTotal}`}
                        <span>→</span>
                      </>
                    )}
                  </button>

                  {/* Security note */}
                  <div className="flex items-center justify-center gap-2 mt-4 text-xs text-white/20">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                    <span>Secure & encrypted payment</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ─── Right — Order Summary ─── */}
          <div className="w-full lg:w-[360px] flex-shrink-0">
            <div className="sticky top-24 rounded-2xl bg-[var(--bg-dark-2)] border border-white/[0.06] p-6">
              <h2 className="handwritten text-xl text-[var(--bg-cream)] mb-4">
                Order Summary
              </h2>

              {/* Items */}
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: item.product.bg }}
                    >
                      <span className="text-sm">🌿</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[var(--bg-cream)] truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-white/30">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm text-[var(--bg-cream)] flex-shrink-0">
                      ₹{item.product.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/[0.06] pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-white/40">
                  <span>Subtotal</span>
                  <span className="text-[var(--bg-cream)]">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-white/40">
                  <span>Savings</span>
                  <span className="text-[var(--green-light)]">-₹{totalSavings}</span>
                </div>
                <div className="flex justify-between text-white/40">
                  <span>Delivery</span>
                  <span className={deliveryFee === 0 ? "text-[var(--green-light)]" : "text-[var(--bg-cream)]"}>
                    {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="border-t border-white/[0.06] pt-2 flex justify-between items-center">
                  <span className="font-semibold text-[var(--bg-cream)]">Total</span>
                  <span className="handwritten text-xl text-[var(--bg-cream)]">
                    ₹{grandTotal}
                  </span>
                </div>
              </div>

              {/* Trust signals */}
              <div className="mt-4 pt-4 border-t border-white/[0.04] flex flex-col gap-1.5">
                {[
                  { icon: "🚚", text: "Delivery in 2–4 days" },
                  { icon: "🛡️", text: "7-day return guarantee" },
                  { icon: "🌿", text: "100% clean-label" },
                ].map((t, i) => (
                  <div key={i} className="flex items-center gap-2 text-[11px] text-white/25">
                    <span>{t.icon}</span>
                    <span>{t.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
