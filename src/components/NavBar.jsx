import { AppBar, Box, Stack, Toolbar } from '@mui/material'
import React from 'react'
import CheckBoxIcon from '@mui/icons-material/CheckBox';

function NavBar() {
  return (
    <Box>
        <AppBar>
            <Toolbar>
                <Stack>
                    <CheckBoxIcon />
                </Stack>
            </Toolbar>
        </AppBar>
    </Box>
  )
}

export default NavBar
