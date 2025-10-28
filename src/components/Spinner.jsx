import React from 'react';

const Spinner = () => {
  return (
    <svg 
      className='spinner'
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 100 100" 
      preserveAspectRatio="xMidYMid" 
      width="198" 
      height="198" 
      style={{ shapeRendering: 'auto', display: 'block', background: 'transparent' }}
    >
      <g>
        <circle 
          strokeWidth="2" 
          stroke="#47a248" 
          fill="none" 
          r="0" 
          cy="50" 
          cx="50"
        >
          <animate 
            begin="0s" 
            calcMode="spline" 
            keySplines="0 0.2 0.8 1" 
            keyTimes="0;1" 
            values="0;40" 
            dur="2.0408163265306123s" 
            repeatCount="indefinite" 
            attributeName="r"
          />
          <animate 
            begin="0s" 
            calcMode="spline" 
            keySplines="0.2 0 0.8 1" 
            keyTimes="0;1" 
            values="1;0" 
            dur="2.0408163265306123s" 
            repeatCount="indefinite" 
            attributeName="opacity"
          />
        </circle>
        <circle 
          strokeWidth="2" 
          stroke="#47a248" 
          fill="none" 
          r="0" 
          cy="50" 
          cx="50"
        >
          <animate 
            begin="-1.0204081632653061s" 
            calcMode="spline" 
            keySplines="0 0.2 0.8 1" 
            keyTimes="0;1" 
            values="0;40" 
            dur="2.0408163265306123s" 
            repeatCount="indefinite" 
            attributeName="r"
          />
          <animate 
            begin="-1.0204081632653061s" 
            calcMode="spline" 
            keySplines="0.2 0 0.8 1" 
            keyTimes="0;1" 
            values="1;0" 
            dur="2.0408163265306123s" 
            repeatCount="indefinite" 
            attributeName="opacity"
          />
        </circle>
      </g>
    </svg>
  );
}

export default Spinner;
