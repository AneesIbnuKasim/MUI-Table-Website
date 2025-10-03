import React, { useEffect, useMemo, useState } from 'react'
import { Box, Button, Chip, FormControl, IconButton, InputBase, InputLabel, MenuItem, Paper, Select, Stack, styled, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, TextField, Typography } from '@mui/material'
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import CustomPagination from './CustomPagination';


const StyledContainer = styled(TableContainer)(({theme})=>({
    width:'100%',
    borderRadius: '10px',
    maxHeight:500,
    width:900
}))
const StyledCell = styled(TableCell)(({theme})=>({
    top:73,
    backgroundColor: '#93cf9e'
}))

function TableComp({searchQuery, setSearchQuery}) {

    const [sortBy, setSortBy] = useState('');
    const [order, setOrder] = useState('asc');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const handleOrder = ()=>{
        setOrder(prev=>{
            return prev === 'asc' ? 'dec' : 'asc'
        })
    }

    // --------------------------Handle Changing Pages--------------------------
    const handleChangePage = (event, newPage)=>{
                setPage(newPage)
    }

    // -----------------------------Handle rows per page----------------------------

    const handleChangeRowsPerPage = (event) => {
        const value =+ event.target.value
        setRowsPerPage(value);
        setPage(0);
      };

    // -----------------------------Handle search-------------------------
const filteredData = useMemo(() => {
  if (!searchQuery) return rows;
  return rows.filter((row) =>
    row.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
}, [searchQuery, rows]);

    // -----------------------------Handle sort-------------------------
const sortedData = useMemo(() => {
  if (!sortBy) return filteredData;

  return [...filteredData].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return order === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      case 'age':
        return order === 'asc' ? a.age - b.age : b.age - a.age;
      case 'date': {
        const [dayA, monthA, yearA] = a.date.split('/').map(Number);
        const [dayB, monthB, yearB] = b.date.split('/').map(Number);
        const dateA = new Date(yearA, monthA - 1, dayA);
        const dateB = new Date(yearB, monthB - 1, dayB);
        return order === 'asc' ? dateA - dateB : dateB - dateA;
      }
      default:
        return 0;
    }
  });
}, [filteredData, sortBy, order]);

    // -----------------------------Handle Pagination-------------------------
const paginatedData = useMemo(() => {
  const start = page * rowsPerPage;
  const end = start + rowsPerPage;
  return sortedData.slice(start, end);
}, [sortedData, page, rowsPerPage]);
    

    
  return (
    <>
    <Paper elevation={5} sx={{margin:'auto',mt:5}}>
        <StyledContainer>
        <Table stickyHeader aria-label="sticky table"  >
            <TableHead >
                <TableRow>
                    <TableCell >Name</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell >
     {/* -----------sort options----------- */}
     <Stack direction={'row'}>
                    <FormControl fullWidth>
        <InputLabel id="select-sort">Sort By</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          sx={{height:'40px'}}
          value={sortBy}
          label="sortby"
          onChange={(e)=>setSortBy(e.target.value)}
          >
          <MenuItem value={'name'}>Name</MenuItem>
          <MenuItem value={'age'}>Age</MenuItem>
          <MenuItem value={'date'}>Date</MenuItem>
        </Select>
      </FormControl>
      <IconButton onClick={handleOrder}>
        {
            order === 'asc' ? (<ArrowDropDownIcon/>) : (<ArrowDropUpIcon/>)
        } <Typography variant='body1'>{order}</Typography>
        </IconButton>
        </Stack>
                    </TableCell>
                    <TableCell></TableCell>
                </TableRow>

                <TableRow>
                    <StyledCell>Name</StyledCell>
                    <StyledCell>Active</StyledCell>
                    <StyledCell>Date</StyledCell>
                    <StyledCell>Age</StyledCell>
                    <StyledCell><Button variant='contained'>Actions</Button></StyledCell>
                </TableRow>
                </TableHead>
            <TableBody >
                {
                    (paginatedData).map((row,index)=>(
                        <TableRow key={index} hover>
                    <TableCell>{row.name}</TableCell>
                    <TableCell><Chip sx={{borderRadius:'50%', width:'20px', height:'20px'}} color={row.status === 'active' ? 'success': row.status=== 'inactive' ? 'error': 'warning' } variant='contained' /> {row.status}</TableCell>
                    <TableCell>{row.date}</TableCell>
                    <TableCell>{row.age}</TableCell>
                    <TableCell colSpan={1}>
                        <IconButton><EditIcon/></IconButton>
                        <IconButton><DeleteIcon/></IconButton>
                        <Button  >View</Button>
                    </TableCell>
                </TableRow>
                    ))
                }
            </TableBody>
        </Table>
    </StyledContainer>
    </Paper>
    <Paper elevation={5} sx={{margin:'auto',mt:5, width:900, height:100, display:'flex',justifyContent:'center',alignItems:'center'}}>
    <TablePagination 
        rowsPerPageOptions={[]}
        labelDisplayedRows={()=>''}
        count={sortedData.length}
        rowsPerPage={rowsPerPage}
        page={page}
        ActionsComponent={(props)=>(<CustomPagination {...props} />)}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
</>
  )
}

export default TableComp


const createData = (name, status, dat, age)=>{
    const date = new Date(dat).toLocaleDateString()
    return {name, status, date, age}
}


const rows = [
    createData('joe','active',new Date(2010,5,1),28),
    createData('david','pending',new Date(2010,5,1),28),
    createData('harry','pending',new Date(2015,3,6),18),
    createData('kahal','inactive',new Date(2022,5,6),54),
    createData('nayam','active',new Date(2024,5,6),25),
    createData('khannam','inactive',new Date(2018,4,7),23),
    createData('zaya','pending',new Date(2024,2,1),38),
    createData('rowa','active',new Date(2020,6,2),33),
    createData('haizal','inactive',new Date(2023,5,1),42),
    createData('nayam','active',new Date(2024,5,6),25),
    createData('khannam','inactive',new Date(2018,4,7),23),
    createData('drake','active',new Date(2014,8,2),36),
    createData('joe','active',new Date(2010,5,1),28),
    createData('nayam','active',new Date(2024,5,6),25),
    createData('khannam','inactive',new Date(2018,4,7),23),
    createData('david','pending',new Date(2010,5,1),28),
    createData('harry','pending',new Date(2015,3,6),18),
    createData('kahal','inactive',new Date(2022,5,6),54),
    createData('zaya','pending',new Date(2024,2,1),38),
    createData('rowa','active',new Date(2020,6,2),33),
    createData('haizal','inactive',new Date(2023,5,1),42),
    createData('nayam','active',new Date(2024,5,6),25),
    createData('khannam','inactive',new Date(2018,4,7),23),
    createData('drake','active',new Date(2014,8,2),36),
    createData('joe','active',new Date(2010,5,1),28),
    createData('david','pending',new Date(2010,5,1),28),
    createData('harry','pending',new Date(2015,3,6),18),
    createData('kahal','inactive',new Date(2022,5,6),54),
    createData('zaya','pending',new Date(2024,2,1),38),
    createData('rowa','active',new Date(2020,6,2),33),
    createData('haizal','inactive',new Date(2023,5,1),42),
    createData('nayam','active',new Date(2024,5,6),25),
    createData('khannam','inactive',new Date(2018,4,7),23),
    createData('drake','active',new Date(2014,8,2),36),
    createData('nayam','active',new Date(2024,5,6),25),
    createData('khannam','inactive',new Date(2018,4,7),23),
    createData('nayam','active',new Date(2024,5,6),25),
    createData('khannam','inactive',new Date(2018,4,7),23),
    createData('joe','active',new Date(2010,5,1),28),
    createData('david','pending',new Date(2010,5,1),28),
    createData('harry','pending',new Date(2015,3,6),18),
    createData('kahal','inactive',new Date(2022,5,6),54),
    createData('zaya','pending',new Date(2024,2,1),38),
    createData('nayam','active',new Date(2024,5,6),25),
    createData('khannam','inactive',new Date(2018,4,7),23),
    createData('rowa','active',new Date(2020,6,2),33),
    createData('haizal','inactive',new Date(2023,5,1),42),
    createData('nayam','active',new Date(2024,5,6),25),
    createData('khannam','inactive',new Date(2018,4,7),23),
    createData('nayam','active',new Date(2024,5,6),25),
    createData('khannam','inactive',new Date(2018,4,7),23),
    createData('drake','active',new Date(2014,8,2),36),
]




