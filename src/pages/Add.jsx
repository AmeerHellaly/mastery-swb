import React, { useState } from 'react'
import { addData, deleteData } from '../api/data'
import CircularProgress from '@mui/material/CircularProgress'
import Button from '@mui/material/Button'
import { Checkbox, TextField, Typography } from '@mui/material'

const Add = () => {
  const [data, setData] = useState({
    userId: 1,
    id: 1,
    title: '',
    completed: false
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    if (e.target.name === 'title') {
      setData({ ...data, title: e.target.value })
    }

    if (e.target.name === 'completed') {
      setData({ ...data, completed: e.target.checked })
    }
  }

  const handleSubmit = async () => {
    try {
      setLoading(true)
      const res = await addData(data)
      setLoading(false)
  
      if (res.status === 201) {
        alert('Add Success')
        setData({
            userId: 1,
            id:   1, 
            title: '',
            completed: false
          })
      } else {
        alert('Add Failed: Unexpected status')
      }
    } catch (error) {
      setLoading(false)
      alert('Add Failed: ' + error.message)
      console.error(error)
    }
  }
  

  const handleDelete = async () => {
    setLoading(true)
    const res = await deleteData(data.id)
    setLoading(false)

    if (res.success) {
      alert('Delete Success')
    }
  }

  return (
    <div>
      <Typography sx={{textAlign:'center',fontSize:32}}>Add Todo</Typography>

      <TextField
       fullWidth
       placeholder='Enter Title'
       variant='outlined'
       color='success'
       name='title'
        value={data.title}
        onChange={handleChange}
        disabled={loading}
      />

        Completed
        <Checkbox
          type="checkbox"
          name="completed"
          checked={data.completed}
          onChange={handleChange}
          disabled={loading}
        />
     

      <Button
        variant="contained"
        onClick={handleSubmit}
        disabled={loading}
        startIcon={loading && <CircularProgress size={20} />}
      >
        Add
      </Button>

      <Button
        variant="outlined"
        color="error"
        onClick={handleDelete}
        disabled={loading}
        startIcon={loading && <CircularProgress size={20} />}
        style={{ marginLeft: 10 }}
      >
        Delete
      </Button>
    </div>
  )
}

export default Add
