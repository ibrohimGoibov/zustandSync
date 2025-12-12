import React, { useState } from 'react'
import { useBearStore } from '../store/todo'
import Button from '@mui/material/Button';
import Input from '@mui/material/Input';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Checkbox from '@mui/material/Checkbox';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const Sync = () => {
  const { data, deleteTodo, addTodo, editTodo } = useBearStore((state) => state)
  const [text, setText] = useState('')
  const [age, setAge] = useState('')
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null)

  const handleOpen = (item) => {
    setEditingId(item.id)
    setText(item.name)
    setAge(item.age)
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    setEditingId(null)
    setText('')
    setAge('')
  }

  const handleSave = () => {
    if (editingId) {
      editTodo(editingId, { name: text, age: age })
      handleClose()
    }
  }

  const handleAdd = () => {
      addTodo({
        id: Date.now(),
        name: text,
        age: Number(age),
        status: false
      })
      setText('')
      setAge('')
  }

  return (
    <div>
      <div className="flex flex-col gap-[10px] w-[400px] mb-4">
        <Input value={text} onChange={(e) => setText(e.target.value)} type="text" placeholder='Name' />
        <Input value={age} onChange={(e) => setAge(e.target.value)} type="text" placeholder='Age' />
        <Button onClick={handleAdd}>Add</Button>
      </div>

      <div className="flex items-center justify-evenly flex-wrap">
  {data.map((item) => (
    <div key={item.id} className='border p-[30px] text-center flex flex-col gap-[10px]'>
      <h1 className='text-[40px] font-[600]'>{item.name}</h1>
      <h2 className='text-[18px]'>{item.age}</h2>
      <h2 style={{color: item.status ? 'red' : 'blue'}}>
        {item.status ? 'Active' : 'Inactive'}
      </h2>

      <Checkbox
        checked={item.status}
        onChange={() => editTodo(item.id, { status: !item.status })}
      />

      <Button variant="contained" onClick={() => deleteTodo(item.id)}>Delete</Button>
      <Button variant="outlined" onClick={() => handleOpen(item)}>Edit</Button>
    </div>
  ))}
</div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="flex flex-col gap-[10px]">
          <Input value={text} onChange={(e) => setText(e.target.value)} type="text" placeholder="Name" />
          <Input value={age} onChange={(e) => setAge(e.target.value)} type="text" placeholder="Age" />
          <div className="flex gap-[10px] justify-end mt-2">
            <Button variant="contained" onClick={handleSave}>Save</Button>
            <Button variant="outlined" onClick={handleClose}>Cancel</Button>
          </div>
        </Box>
      </Modal>
    </div>
  )
}

export default Sync
