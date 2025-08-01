import React, { useState } from 'react';

const Marksheet = () => {
  const [marks, setMarks] = useState(Array(5).fill(''));
  const [result, setResult] = useState(null);

  const handleChange = (index, value) => {
    const newMarks = [...marks];
    newMarks[index] = value;
    setMarks(newMarks);
  };

  const calculateResult = () => {
    const numericMarks = marks.map(Number);
    if (numericMarks.some(mark => isNaN(mark) || mark < 0 || mark > 100)) {
      alert('Please enter valid marks between 0 and 100 for all subjects.');
      return;
    }

    const total = numericMarks.reduce((sum, mark) => sum + mark, 0);
    const average = total / numericMarks.length;
    const status = average >= 40 ? 'Pass' : 'Fail';

    setResult({ total, average, status });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
      <h2>Marksheet</h2>
      {marks.map((mark, index) => (
        <div key={index}>
          <label>Subject {index + 1} Marks:</label>
          <input
            type="number"
            value={mark}
            onChange={(e) => handleChange(index, e.target.value)}
            min="0"
            max="100"
          />
        </div>
      ))}

      <button onClick={calculateResult} style={{ marginTop: '10px' }}>
        Calculate
      </button>

      {result && (
        <div style={{ marginTop: '20px' }}>
          <p><strong>Total Marks:</strong> {result.total}</p>
          <p><strong>Average:</strong> {result.average.toFixed(2)}</p>
          <p><strong>Status:</strong> {result.status}</p>
        </div>
      )}
    </div>
  );
};

export default Marksheet;
