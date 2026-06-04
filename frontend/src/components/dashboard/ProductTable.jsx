import {
  Link,
} from "react-router-dom";

const ProductTable = ({
  products,
  onDelete,
}) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden card-shadow">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-4">
              Product
            </th>
            <th className="p-4">
              Price
            </th>
            <th className="p-4">
              Qty
            </th>
            <th className="p-4">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {products?.map(
            (product) => (
              <tr
                key={
                  product._id
                }
              >
                <td className="p-4">
                  {
                    product.productName
                  }
                </td>

                <td className="p-4">
                  ₹
                  {
                    product.price
                  }
                </td>

                <td className="p-4">
                  {
                    product.quantity
                  }
                </td>

                <td className="p-4 flex gap-2">
                  <Link
                    to={`/farmer/edit-product/${product._id}`}
                    className="px-3 py-2 bg-blue-500 text-white rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() =>
                      onDelete(
                        product._id
                      )
                    }
                    className="px-3 py-2 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;