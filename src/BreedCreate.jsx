import React, { useState } from 'react';

export default function BreedCreate({ onCreate }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [origin, setOrigin] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!name) return;
    onCreate({ name, description, origin });
    setName('');
    setDescription('');
    setOrigin('');
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-900 p-4 rounded mb-4">
      <h2 className="text-xl font-bold text-pink-400 mb-2">Add New Breed</h2>
      <input className="block w-full mb-2 p-2 rounded bg-gray-800 text-white" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input className="block w-full mb-2 p-2 rounded bg-gray-800 text-white" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <input className="block w-full mb-2 p-2 rounded bg-gray-800 text-white" placeholder="Origin" value={origin} onChange={e => setOrigin(e.target.value)} />
      <button className="bg-pink-500 text-white px-4 py-2 rounded" type="submit">Add Breed</button>
    </form>
  );
}
