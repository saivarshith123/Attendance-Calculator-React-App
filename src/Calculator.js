import React, { useState } from 'react';
import Result from './Result';

function Calculator({ title, description, totalLabel, attendedLabel, totalPlaceholder, attendedPlaceholder, onCalculate }) {
    const [total, setTotal] = useState('');
    const [attended, setAttended] = useState('');
    const [result, setResult] = useState(null); // { message: '', type: '' }

    const handleCalculate = () => {
        const totalNum = parseInt(total);
        const attendedNum = parseInt(attended);

        if (isNaN(totalNum) || isNaN(attendedNum) || totalNum < 0 || attendedNum < 0) {
            setResult({ message: "Error: Please enter valid, non-negative numbers.", type: 'error' });
            return;
        }
        if (attendedNum > totalNum) {
            setResult({ message: "Error: Attended classes cannot be greater than total classes.", type: 'error' });
            return;
        }

        const calculationResult = onCalculate(totalNum, attendedNum);
        setResult(calculationResult);
    };

    return (
        <div className="calculator">
            <h2>{title}</h2>
            <p>{description}</p>
            <div className="input-group">
                <label htmlFor="total-input">{totalLabel}</label>
                <input
                    type="number"
                    id="total-input"
                    className="input-field"
                    placeholder={totalPlaceholder}
                    value={total}
                    onChange={(e) => setTotal(e.target.value)}
                />
            </div>
            <div className="input-group">
                <label htmlFor="attended-input">{attendedLabel}</label>
                <input
                    type="number"
                    id="attended-input"
                    className="input-field"
                    placeholder={attendedPlaceholder}
                    value={attended}
                    onChange={(e) => setAttended(e.target.value)}
                />
            </div>
            <button className="calc-button" onClick={handleCalculate}>
                Calculate
            </button>
            
            {result && <Result message={result.message} type={result.type} />}
        </div>
    );
}

export default Calculator;
