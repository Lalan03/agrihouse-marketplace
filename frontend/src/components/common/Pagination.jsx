const Pagination = ({
  page,
  totalPages,
  setPage,
}) => {
  if (totalPages <= 1)
    return null;

  const pages = [
    ...Array(totalPages),
  ].map((_, i) => i + 1);

  return (
    <div className="flex flex-wrap justify-center gap-2 mt-10">
      <button
        disabled={page === 1}
        onClick={() =>
          setPage(page - 1)
        }
        className="px-4 py-2 bg-gray-200 rounded-lg"
      >
        Prev
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() =>
            setPage(p)
          }
          className={`px-4 py-2 rounded-lg ${
            page === p
              ? "bg-green-600 text-white"
              : "bg-gray-200"
          }`}
        >
          {p}
        </button>
      ))}

      <button
        disabled={
          page === totalPages
        }
        onClick={() =>
          setPage(page + 1)
        }
        className="px-4 py-2 bg-gray-200 rounded-lg"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;