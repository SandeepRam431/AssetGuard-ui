import { useQuery } from '@tanstack/react-query';
import agent from '../../../app/api/Agent';

import { 
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, 
    Typography, CircularProgress, Alert, Button, Box 
} from '@mui/material';

// Props to handle navigation (we will clean this up with Router later)
interface Props {
    openCreateForm: () => void;
}

export default function AssetDashboard({ openCreateForm }: Props) {
    
    // FETCH DATA using React Query
    const { data: assets, isLoading, isError } = useQuery({
        queryKey: ['assets'], // Unique key for caching
        queryFn: agent.Assets.list
    });

    if (isLoading) return <CircularProgress />;
    if (isError) return <Alert severity="error">Error loading assets</Alert>;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h4">Asset Inventory</Typography>
                <Button variant="contained" onClick={openCreateForm}>
                    Add New Asset
                </Button>
            </Box>

            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                            <TableCell>Name</TableCell>
                            <TableCell>Serial Number</TableCell>
                            <TableCell>Price</TableCell>
                            <TableCell>Date Purchased</TableCell>
                            <TableCell>Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {assets?.map((asset) => (
                            <TableRow
                                key={asset.id}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {asset.name}
                                </TableCell>
                                <TableCell>{asset.serialNumber}</TableCell>
                                <TableCell>₹{asset.purchasePrice}</TableCell>
                                <TableCell>{new Date(asset.purchaseDate).toLocaleDateString()}</TableCell>
                                <TableCell>{asset.status}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}