import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {
  const [give, setGive] = useState('');
  const [task, setTask] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    handleread();
  }, []);

  const handlecreate = async (taskText) => {
    try {
      await axios.post("http://localhost:5000/task", { task: taskText });
      setGive('');
      handleread();
    } catch (err) {
      console.error(err);
    }
  };

  const handleread = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/task");
      setTask(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handledelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/task/${id}`);
      setTask(task.filter(f => f._id !== id)); // corrected
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className='todo'>
      <h2>Todo List</h2>
      <input
        type="text"
        value={give}
        onChange={(e) => setGive(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={() => handlecreate(give)}>Add</button>

      {loading ? (
        <p>Loading...</p>
      ) : (
        task.length > 0 ? (
          task.map((t) => (
            <div key={t._id} className='tasks'>
              <h3>{t.task}</h3>
              <button onClick={() => handledelete(t._id)}>Delete</button>
            </div>
          ))
        ) : (
          <p>No tasks found.</p>
        )
      )}
    </div>
  );
}

export default App;
