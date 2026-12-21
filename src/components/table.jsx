import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { useNavigate } from "react-router-dom";

export function ListTable({ data, selected }) {
    const navigate = useNavigate()
    const filter = data.filter((value) => value.title.toLowerCase().includes(selected.toLowerCase()));

    return (
        <TableContainer className="min-h-0 flex-1 overflow-auto">
            <Table stickyHeader>
                <TableHead>
                    <TableRow>
                        <TableCell className="bg-primary font-bold text-white">User Id</TableCell>
                        <TableCell className="bg-primary font-bold text-white">Title</TableCell>
                        <TableCell className="bg-primary font-bold text-white">Detail Item</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {filter.map((value) => (
                        <TableRow key={value.id} hover>
                            <TableCell>{value.userId}</TableCell>
                            <TableCell>{value.title}</TableCell>
                            <TableCell>
                                <Button className="text-primary" onClick={() => navigate(`/detail/${value.id}`)}>
                                    Detail
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}