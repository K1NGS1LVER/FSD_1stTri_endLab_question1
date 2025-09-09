
import React, { useState } from 'react';
import BreedList from './BreedList.jsx';
import BreedCreate from './BreedCreate.jsx';
import BreedEdit from './BreedEdit.jsx';
import BreedShow from './BreedShow.jsx';

function App() {
  const [breeds, setBreeds] = useState([
    { id: 1, name: 'Labrador Retriever', description: 'Friendly and outgoing', origin: 'Canada' },
    { id: 2, name: 'German Shepherd', description: 'Intelligent and versatile', origin: 'Germany' },
  ]);
  const [showBreed, setShowBreed] = useState(null);
  const [editBreed, setEditBreed] = useState(null);

  function handleCreate(breed) {
    setBreeds([...breeds, { ...breed, id: Date.now() }]);
  }
  function handleShow(breed) {
    setShowBreed(breed);
    setEditBreed(null);
  }
  function handleEdit(breed) {
    setEditBreed(breed);
    setShowBreed(null);
  }
  function handleUpdate(updated) {
    setBreeds(breeds.map(b => b.id === updated.id ? updated : b));
    setEditBreed(null);
  }
  function handleDelete(id) {
    setBreeds(breeds.filter(b => b.id !== id));
    setShowBreed(null);
    setEditBreed(null);
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start py-8 relative"
      style={{
        background: 'linear-gradient(135deg, #ff69b4 0%, #23272a 100%)',
        overflow: 'hidden',
      }}
    >
      <img
        src="https://images.unsplash.com/photo-1534361960057-19889db9621e?fm=jpg&amp;q=60&amp;w=3000&amp;ixlib=rb-4.1.0&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA=="
        alt="Dog background"
        className="absolute inset-0 w-full h-full object-cover opacity-20 z-0"
        style={{ pointerEvents: 'none' }}
      />
      <div className="relative z-10 w-full max-w-xl">
        <h1 className="text-4xl font-bold text-pink-500 mb-6 text-center drop-shadow-lg">Pet Dog Breed Management</h1>
        <BreedCreate onCreate={handleCreate} />
        {editBreed && <BreedEdit breed={editBreed} onUpdate={handleUpdate} onCancel={() => setEditBreed(null)} />}
        {showBreed && <BreedShow breed={showBreed} onClose={() => setShowBreed(null)} />}
        <BreedList breeds={breeds} onShow={handleShow} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
