import { Box, Stack } from "@mui/material"
import TableComp from "./components/TableComp"
import NavBar from "./components/NavBar"
import { useState } from "react"

function App() {

  const [ searchQuery, setSearchQuery ] = useState('')

  return (
    <>
      <NavBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Box mt={6}>
      <Stack>
      <TableComp searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </Stack>
      </Box>
    </>
  )
}

export default App
