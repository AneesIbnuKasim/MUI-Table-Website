import { Box, Stack } from "@mui/material"
import TableComp from "./components/TableComp"
import NavBar from "./components/NavBar"

function App() {

  return (
    <>
      <NavBar />
      <Box mt={6}>
      <Stack>
      <TableComp/>§
      </Stack>
      </Box>
    </>
  )
}

export default App
