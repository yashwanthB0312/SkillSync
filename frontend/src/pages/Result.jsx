import React from 'react';
import { useLocation } from 'react-router-dom';


export default function Result() {
const { state } = useLocation();
if (!state) return <div>No result</div>;


return (
<div className="p-6">
<h1 className="text-2xl mb-4">Your Score: {state.score}%</h1>
<ul className="space-y-3">
{state.detailed.map((d, i) => (
<li key={i} className="border p-3 rounded">
<div>{d.correct ? '✅' : '❌'} Question {i+1}</div>
<div className="text-sm">{d.explanation}</div>
</li>
))}
</ul>
</div>
);
}