
export default function BreedShow({ breed, onClose }) {
  if (!breed) return null;
  return (
    <div className="bg-gray-900 p-4 rounded mb-4 flex flex-col items-center shadow-lg">
      <h2 className="text-xl font-bold text-pink-400 mb-2">Breed Details</h2>
  {/* No dog image, background image is set in App.jsx */}
      <div className="text-white mb-2"><strong>Name:</strong> {breed.name}</div>
      <div className="text-white mb-2"><strong>Description:</strong> {breed.description}</div>
      <div className="text-white mb-2"><strong>Origin:</strong> {breed.origin}</div>
      <button className="bg-pink-500 text-white px-4 py-2 rounded mt-2" onClick={onClose}>Close</button>
    </div>
  );
}
