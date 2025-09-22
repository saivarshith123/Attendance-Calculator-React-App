/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState } from 'react';
import './index.css';
import Calculator from './Calculator';

function App() {
    // State to track the active calculator
    const [activeCalculator, setActiveCalculator] = useState('theory');

    // Logic for calculating theory attendance
    const calculateTheory = (total, attended) => {
        const currentPercentage = total > 0 ? (attended / total) * 100 : 0;
        let message = `Your current attendance is ${Math.floor(currentPercentage)}%.<br>`;
        
        if (currentPercentage >= 75) {
            const skippable = Math.floor((4 * attended / 3) - total);
            const classText = skippable === 1 ? "class" : "classes";
            message += `To maintain 75%, you can skip the next ${skippable} ${classText}.`;
            return { message, type: 'success' };
        } else {
            const needed = (3 * total) - (4 * attended);
            const classText = needed === 1 ? "class" : "classes";
            message += `You must attend the next ${needed} consecutive ${classText} to reach 75%.`;
            return { message, type: 'warning' };
        }
    };
    
    // Logic for calculating lab attendance
    const calculateLab = (total, attended) => {
        if (total % 2 !== 0 || attended % 2 !== 0) {
            return { message: "Error: Lab hour equivalents must be even numbers.", type: 'error' };
        }
        
        const totalLabs = Math.floor(total / 2);
        const attendedLabs = Math.floor(attended / 2);
        
        const currentPercentage = totalLabs > 0 ? (attendedLabs / totalLabs) * 100 : 0;
        let message = `Your current lab attendance is ${Math.floor(currentPercentage)}%.<br>`;

        if (currentPercentage >= 75) {
            const skippable = Math.floor((4 * attendedLabs / 3) - totalLabs);
            const labText = skippable === 1 ? "lab" : "labs";
            message += `To maintain 75%, you can skip the next ${skippable} ${labText}.`;
            return { message, type: 'success' };
        } else {
            const needed = (3 * totalLabs) - (4 * attendedLabs);
            const labText = needed === 1 ? "lab" : "labs";
            message += `You must attend the next ${needed} consecutive ${labText} to reach 75%.`;
            return { message, type: 'warning' };
        }
    };


    return (
        <>
            <nav>
                <a 
                    className={`nav-link ${activeCalculator === 'theory' ? 'active' : ''}`}
                    onClick={() => setActiveCalculator('theory')}
                >
                    Theory Calculator
                </a>
                <a 
                    className={`nav-link ${activeCalculator === 'lab' ? 'active' : ''}`}
                    onClick={() => setActiveCalculator('lab')}
                >
                    Lab Calculator
                </a>
            </nav>

            <div className="calculator-container">
                {activeCalculator === 'theory' ? (
                    <Calculator
                        title="Theory Attendance"
                        description="Calculate attendance for your theory classes."
                        totalLabel="Total Classes Conducted"
                        attendedLabel="Classes You Attended"
                        totalPlaceholder="e.g., 50"
                        attendedPlaceholder="e.g., 40"
                        onCalculate={calculateTheory}
                    />
                ) : (
                    <Calculator
                        title="Lab Attendance"
                        description="Enter hours as theory classes (2 hrs = 1 lab)."
                        totalLabel="Total Theory-Equivalent Hours"
                        attendedLabel="Theory-Equivalent Hours Attended"
                        totalPlaceholder="e.g., 44"
                        attendedPlaceholder="e.g., 30"
                        onCalculate={calculateLab}
                    />
                )}
            </div>
        </>
    );
}

export default App;
