
import React, { useState, useEffect } from "react";

const SumCalculator = () => {
  const [numbers, setNumbers] = useState([]);
  const [sum, setSum] = useState(0);

  const handleChange = (e) => {
    const value = parseInt(e.target.value, 10);

    if (!isNaN(value)) {
      setNumbers((prev) => [...prev, value]);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      const total = numbers.reduce((acc, num) => acc + num, 0);
      setSum(total);
    }, 0);

    return () => clearTimeout(timer);
  }, [numbers]);

  return (
    <div>
      <h2>Sum Calculator</h2>
      <input
        type="number"
        onChange={handleChange}
      />
      <p>Total Sum: {sum}</p>
    </div>
  );
};

export default SumCalculator;
