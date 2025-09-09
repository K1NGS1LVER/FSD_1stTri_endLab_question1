import React, { useState, useEffect } from 'react';

export default function BreedEdit({ breed, onUpdate, onCancel }) {
  const [name, setName] = useState(breed?.name || '');
  const [description, setDescription] = useState(breed?.description || '');
  const [origin, setOrigin] = useState(breed?.origin || '');

  useEffect(() => {
    setName(breed?.name || '');
    setDescription(breed?.description || '');
    setOrigin(breed?.origin || '');
  }, [breed]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name) return;
    onUpdate({ ...breed, name, description, origin });
  }

  if (!breed) return null;

  return (
    <form onSubmit={handleSubmit} className="bg-gray-900 p-4 rounded mb-4">
      <h2 className="text-xl font-bold text-pink-400 mb-2">Edit Breed</h2>
      <input className="block w-full mb-2 p-2 rounded bg-gray-800 text-white" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input className="block w-full mb-2 p-2 rounded bg-gray-800 text-white" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <input className="block w-full mb-2 p-2 rounded bg-gray-800 text-white" placeholder="Origin" value={origin} onChange={e => setOrigin(e.target.value)} />
      <button className="bg-pink-500 text-white px-4 py-2 rounded mr-2" type="submit">Update</button>
      <button className="bg-gray-600 text-white px-4 py-2 rounded" type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}
