
export default function BreedList({ breeds, onShow, onEdit, onDelete }) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 text-pink-500">Dog Breeds</h2>
      <ul className="space-y-4">
        {breeds.map((breed) => (
          <li key={breed.id} className="bg-gray-800 p-4 rounded-lg flex items-center shadow-lg hover:scale-105 transition-transform duration-200">
            <div className="flex-1">
              <span className="text-white font-semibold text-lg">{breed.name}</span>
              <div className="text-gray-300 text-sm">{breed.origin}</div>
            </div>
            <div className="space-x-2">
              <button className="bg-pink-500 text-white px-2 py-1 rounded shadow hover:bg-pink-400" onClick={() => onShow(breed)}>Show</button>
              <button className="bg-pink-700 text-white px-2 py-1 rounded shadow hover:bg-pink-600" onClick={() => onEdit(breed)}>Edit</button>
              <button className="bg-gray-600 text-white px-2 py-1 rounded shadow hover:bg-gray-500" onClick={() => onDelete(breed.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
