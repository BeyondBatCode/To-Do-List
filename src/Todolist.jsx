import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Todolist.css'

function Todolist() {
  const [activity, setActivity] = useState('');
  const [listData, setlistData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState('');

  function addActivity() {
    if (!activity.trim()) return;
    const newTask = {
      id: Date.now(),
      text: activity
    };
    setlistData([...listData, newTask]);
    setActivity('');
  }

  function removeActivity(id) {
    setlistData(listData.filter(item => item.id !== id));
    if (editIndex === id) setEditIndex(null);
  }

  function startEdit(task) {
    setEditIndex(task.id);
    setEditValue(task.text);
  }

  function saveEdit(id) {
    setlistData(listData.map(item =>
      item.id === id ? { ...item, text: editValue } : item
    ));
    setEditIndex(null);
  }

  return (
    <div className="container">
      <div className="header">ToDo-List</div>
      <div className="input-group">
        <input
          type="text"
          placeholder='Add Activity'
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addActivity()}
        />
        <button onClick={addActivity}>Add</button>
      </div>

      <p className='list-heading'>Your Tasks :</p>

      <div className="list-wrapper">
        <AnimatePresence initial={false} mode='popLayout'>
          {listData.map((task) => (
            <motion.div
              layout
              key={task.id}
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              exit={{
                opacity: 0,
                x: 50,
                filter: 'blur(10px)',
                transition: { duration: 0.3 }
              }}
              className="task-item-wrapper"
            >
              <div className="item-row">
                {editIndex === task.id ? (
                  <input
                    type="text"
                    className="edit-input"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    autoFocus
                    onKeyDown={(e) => e.key === 'Enter' && saveEdit(task.id)}
                  />
                ) : (
                  <div className='list-data'>{task.text}</div>
                )}

                <div className="btnpostion">
                  {editIndex === task.id ? (
                    <button
                      className="save-btn animated-save"
                      onClick={() => saveEdit(task.id)}
                    >
                      Save
                    </button>
                  ) : (
                    <button className="edit-btn" onClick={() => startEdit(task)}>Edit</button>
                  )}
                  <button className="remove-btn" onClick={() => removeActivity(task.id)}>Remove</button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Todolist