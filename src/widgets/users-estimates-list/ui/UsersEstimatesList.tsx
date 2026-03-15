import { useEffect } from 'react'
import {
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Alert,
  Container,
  Paper,
} from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '@/app/store'
import { fetchUsersEstimatesThunk } from '@/features/users-estimates'
import { ExpandMoreIcon } from '@/shared/ui/ExpandMoreIcon'

export function UsersEstimatesList() {
  const dispatch = useDispatch<AppDispatch>()
  const { data, loading, error } = useSelector((state: RootState) => state.usersEstimates)

  useEffect(() => {
    dispatch(fetchUsersEstimatesThunk())
  }, [dispatch])

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    )
  }

  if (!data.length) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="info">Нет данных для отображения</Alert>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 3 }}>
        Пользователи и оценки по задачам
      </Typography>

      <Box display="flex" flexDirection="column" gap={2}>
        {data.map((user) => (
          <Card key={user.name} variant="outlined" sx={{ overflow: 'hidden' }}>
            <CardContent sx={{ pb: 0 }}>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                flexWrap="wrap"
                gap={1}
              >
                <Typography variant="h6" component="h2">
                  {user.name}
                </Typography>
                <Chip
                  label={`Всего: ${user.total_estimate} ч`}
                  color="primary"
                  variant="filled"
                  size="medium"
                />
              </Box>
            </CardContent>

            <Box sx={{ px: 2, pb: 2, mt:2 }}>
              {user.projects_estimates.map((project) => (
                <Accordion
                  key={project.name}
                  disableGutters
                  elevation={0}
                  sx={{
                    '&:before': { display: 'none' },
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 1,
                    mb: 1,
                    '&:last-of-type': { mb: 0 },
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box display="flex" alignItems="center" gap={1} width="100%">
                      <Typography fontWeight={500}>{project.name}</Typography>
                      <Chip
                        label={`${project.total_estimate} ч`}
                        size="small"
                        variant="outlined"
                        sx={{ ml: 'auto', mr: 1 }}
                      />
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Задача</TableCell>
                            <TableCell align="right" width={100}>
                              Оценка
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {project.tasks.map((task) => (
                            <TableRow key={task.id}>
                              <TableCell>{task.title}</TableCell>
                              <TableCell align="right">{task.estimate} ч</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </Paper>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Card>
        ))}
      </Box>
    </Container>
  )
}
