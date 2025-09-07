import React, { useState } from "react";
import api from "../api/axios";

export default function AdminPanel(){
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState([]);
  const addQuestion = () => setQuestions(prev => [...prev, { question: '', options: ['', ''], answer: '', explanation: '' }]);
  const updateQuestion = (idx, key, value) => setQuestions(prev => prev.map((q,i)=> i===idx ? { ...q, [key]: value } : q));

  const submit = async () => {
    try {
      await api.post('/quizzes', { title, category, description, questions });
      alert('Quiz created');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || 'Failed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl mb-4">Admin - Create Quiz</h1>
      <div className="space-y-3">
        <input className="w-full p-2 border rounded" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} />
        <textarea className="w-full p-2 border rounded" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />

        <div>
          <h3 className="font-semibold">Questions</h3>
          {questions.map((q, idx) => (
            <div key={idx} className="p-3 border rounded mb-2">
              <input className="w-full p-1 border rounded mb-1" placeholder="Question text" value={q.question} onChange={e=>updateQuestion(idx,'question',e.target.value)} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {q.options.map((opt,i) => (
                  <input key={i} className="p-1 border rounded" placeholder={`Option ${i+1}`} value={opt} onChange={e=>{
                    const newOpts = [...q.options]; newOpts[i] = e.target.value; updateQuestion(idx,'options',newOpts);
                  }} />
                ))}
              </div>
              <div className="mt-2 flex items-center space-x-2">
                <input className="p-1 border rounded" placeholder="Correct answer" value={q.answer} onChange={e=>updateQuestion(idx,'answer',e.target.value)} />
                <button onClick={()=>{
                  const newOpts = [...q.options, '']; updateQuestion(idx,'options',newOpts);
                }} className="px-2 py-1 border rounded">+ option</button>
              </div>
              <textarea className="w-full p-1 border rounded mt-2" placeholder="Explanation" value={q.explanation} onChange={e=>updateQuestion(idx,'explanation',e.target.value)} />
            </div>
          ))}
          <button onClick={addQuestion} className="px-3 py-1 border rounded">Add Question</button>
        </div>

        <div>
          <button onClick={submit} className="px-4 py-2 bg-green-600 text-white rounded">Create Quiz</button>
        </div>
      </div>
    </div>
  );
}