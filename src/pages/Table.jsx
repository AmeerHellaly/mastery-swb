import React, { useEffect, useState } from 'react'
import { getData } from '../api/data'
import {
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Button,
  Typography,
  Box
} from '@mui/material'

const Table = () => {
  const [dataDummy, setDataDummy] = useState([])
  const [loading, setLoading] = useState(false)

  const getDataDummy = () => {
    setTimeout(() => setLoading(true), 0);
  
    getData()
      .then(res => {
        setTimeout(() => {
          setLoading(false);
          if (res.status === 200) {
            setDataDummy(res.data);
          } else {
            alert('Failed to fetch data: Unexpected status ' + res.status);
            console.error('Unexpected status:', res.status, res);
          }
        }, 0);
      })
      .catch(error => {
        setTimeout(() => {
          setLoading(false);
          alert('Error fetching data: ' + error.message);
          console.error('Fetch error:', error);
        }, 0);
      });
  }
  

  useEffect(() => {
    getDataDummy()
  }, [])

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom>
        Todos List
      </Typography>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ mb: 2 }}>
          <MuiTable>
            <TableHead>
              <TableRow>
                <TableCell>User ID</TableCell>
                <TableCell>ID</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Completed</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {dataDummy.map((val) => (
                <TableRow key={val.id}>
                  <TableCell>{val.userId}</TableCell>
                  <TableCell>{val.id}</TableCell>
                  <TableCell>{val.title}</TableCell>
                  <TableCell>{val.completed ? 'Yes' : 'No'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </MuiTable>
        </TableContainer>
      )}

      <Button variant="contained" onClick={getDataDummy} disabled={loading}>
        {loading ? 'Loading...' : 'Refresh'}
      </Button>
    </Box>
  )
}

export default Table
