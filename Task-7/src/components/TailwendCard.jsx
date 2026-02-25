function TailwindCard() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="bg-white p-6 rounded-lg shadow-md w-72 text-center">
        <h2 className="text-xl font-bold mb-2">
          Tailwind Card
        </h2>

        <p className="text-gray-600 mb-4">
          Styled using Tailwind CSS.
        </p>

        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Click Me
        </button>
      </div>
    </div>
  );
}

export default TailwindCard;