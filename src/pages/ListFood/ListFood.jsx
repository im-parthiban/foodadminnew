import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import './ListFood.css'
import { deleteFood, getFoodList } from '../../services/foodService'

const ListFood = () => {

  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    try {
      const data = await getFoodList();
      setList(data);
    } catch (error) {
      toast.error('Error while reading the foods.');
    } finally {
      setLoading(false);
    }
  }

  const removeFood = async (foodId, foodName) => {
    if (!window.confirm(`Delete "${foodName}"? This cannot be undone.`)) {
      return;
    }
    try {
      const success = await deleteFood(foodId);
      if (success) {
        toast.success('Food removed.');
        await fetchList();
      } else {
        toast.error('Error occurred while removing the food.');
      }
    } catch (error) {
      toast.error('Error occurred while removing the food.');
    }
  }

  useEffect(() => {
    fetchList();
  }, [])

  return (
    <div className="py-5 row justify-content-center">
      <div className="col-11 card">
        <table className='table'>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center text-muted py-4">Loading...</td>
              </tr>
            ) : list.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center text-muted py-4">No foods yet. Add one from "Add Food".</td>
              </tr>
            ) : (
              list.map((item) => (
                <tr key={item.id}>
                  <td>
                    <img src={item.imageUrl} alt={item.name} height={48} width={48}/>
                  </td>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>&#8377;{Number(item.price).toFixed(2)}</td>
                  <td>
                    <button
                      type="button"
                      className='btn btn-link text-danger p-0'
                      onClick={() => removeFood(item.id, item.name)}
                      aria-label={`Delete ${item.name}`}
                    >
                      <i className='bi bi-x-circle-fill'></i>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListFood