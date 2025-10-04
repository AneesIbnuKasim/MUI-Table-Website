import { Button, Stack, styled, Typography } from '@mui/material';
import React from 'react'

  const CustomButton = styled(Button)(({theme})=>({
    width: 100,
    borderRadius: 20,
    padding:9,
  }))

    function CustomPagination({ count, page, rowsPerPage, onPageChange }) {
        const handleBack = (event) => onPageChange(event, page - 1);
        const handleNext = (event) => onPageChange(event, page + 1);
        const handleLast = (event) => onPageChange(event, Math.ceil(count / rowsPerPage)-1)
        const totalPages = Math.ceil(count / rowsPerPage)
      
        return (
            <Stack spacing={2} textAlign={'center'}>
            {/* ---------------------Dot pagination------------------ */}
            <Stack direction="row" spacing={2} justifyContent={'center'}>
        {Array.from({ length: totalPages }).map((_, index) => (
          <Typography
            key={index}
            sx={{
              fontSize: "2rem",
              lineHeight: 1,
              color: index === page ? "primary.main" : "text.disabled",
              transition: "color 0.2s",
              cursor: "pointer",
              "&:hover": { color: "primary.main" }
            }}
            onClick={(event) => onPageChange(event, index)}
          >
            •
          </Typography>
        ))}
      </Stack>

      {/* -------------------------buttons stack----------------------- */}
          <Stack direction={'row'} gap={2}>
            <CustomButton sx={{width:2}} variant='outlined'>
                {page+1}
            </CustomButton>
            <CustomButton variant='outlined'  onClick={handleBack} disabled={page === 0}>
              <Typography>Previous</Typography>
            </CustomButton>

            <CustomButton variant='outlined'  onClick={handleNext} disabled={page >= Math.ceil(count / rowsPerPage) - 1}>
              <Typography>Next</Typography>
            </CustomButton>
            
            <Stack spacing={1} direction={'row'} sx={{alignItems:'center'}}>
            <CustomButton onClick={handleLast} sx={{width:2}} variant='outlined'>
                {Math.ceil(count / rowsPerPage)}
            </CustomButton >
            <Typography variant='body2' >Pages</Typography>
            </Stack>
          </Stack>
            </Stack>
        );
      }

export default CustomPagination
