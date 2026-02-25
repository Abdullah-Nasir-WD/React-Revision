function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-red-500 mb-4">
          404
        </h1>
        <p className="text-lg mb-4">
          Page Not Found
        </p>
        <a
          href="/"
          className="text-blue-500 underline"
        >
          Go Back Home
        </a>
      </div>
    </div>
  );
}

export default NotFound;