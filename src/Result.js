import React from 'react';

function Result({ message, type }) {
    // Using dangerouslySetInnerHTML to render the <br> tag from the message string.
    // This is safe here because we are controlling the string content.
    return (
        <div 
            className={`result-container ${type}`}
            dangerouslySetInnerHTML={{ __html: message }}
        />
    );
}

export default Result;
