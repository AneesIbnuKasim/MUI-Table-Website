import { AppBar, Box, IconButton, InputBase, Stack, Toolbar, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import PersonIcon from '@mui/icons-material/Person';
import MenuIcon from '@mui/icons-material/Menu';

function NavBar({searchQuery, setSearchQuery}) {

    useEffect(()=>{
        console.log(searchQuery);
        
    },[searchQuery])
  return (
    <Box>
        <AppBar>
            <Toolbar sx={{justifyContent:'space-between'}}>
                <Stack spacing={1} direction={'row'} sx={{alignItems:'center'}}>
                    <CheckBoxIcon />
                    <Typography variant='h5' >
                        Material UI
                    </Typography>
                </Stack>
                <Stack direction={'row'} spacing={1}>
                    <InputBase value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} placeholder='search...' sx={{backgroundColor:'white',padding:'2px 8px',}} />
                    <IconButton ><PersonIcon fontSize='medium' /></IconButton>
                    <IconButton><MenuIcon fontSize='medium' /></IconButton>
                </Stack>
            </Toolbar>
        </AppBar>
    </Box>
  )
}

export default NavBar
