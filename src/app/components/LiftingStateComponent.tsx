"use client";

import { useState } from "react";

function ChildrenA({ onUpdate }: { onUpdate: () => void }) {
  return (
    <button
      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
      onClick={onUpdate}
    >
      Update Amount
    </button>
  );
}

function ChildrenB({ amount }: { amount: number }) {
  return <h1 className="text-xl mt-4">Here is the updated amount: {amount}</h1>;
}

export default function LiftingStateComponent() {
  const [amount, setAmount] = useState(0);

  return (
    <div className="p-10">
      <ChildrenA onUpdate={() => setAmount(amount + 1)} />
      <ChildrenB amount={amount} />
    </div>
  );
}
