import { useForm } from 'react-hook-form';
import { Button, TextField, Paper, Typography, Box, MenuItem } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import agent from '../../../app/api/Agent';
import { type AssetFormValues, AssetStatus } from '../../../app/models/asset';

export default function AssetForm() {
    
    // 1. Setup React Hook Form
    const { register, handleSubmit, formState: { errors } } = useForm<AssetFormValues>();

    // 2. Setup React Query Mutation (Handles the API call)
    const mutation = useMutation({
        mutationFn: (newAsset: AssetFormValues) => agent.Assets.create(newAsset),
        onSuccess: () => {
            alert('Asset created successfully!');
            // Ideally, we would redirect or clear the form here
        },
        onError: (error) => {
            console.error(error);
            alert('Failed to create asset. Check console.');
        }
    });

    // 3. Handle Submit
    const onSubmit = (data: AssetFormValues) => {
        // Convert string price to number just in case
        data.purchasePrice = Number(data.purchasePrice);
        // Ensure status is number
        data.status = Number(data.status);
        
        mutation.mutate(data);
    };

    return (
        <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
            <Typography variant="h5" gutterBottom>
                Create New Asset
            </Typography>
            
            <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ mt: 1 }}>
                
                {/* Name Field */}
                <TextField
                    margin="normal"
                    fullWidth
                    label="Asset Name (e.g. MacBook Pro)"
                    {...register("name", { required: "Name is required" })}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                />

                {/* Serial Number */}
                <TextField
                    margin="normal"
                    fullWidth
                    label="Serial Number"
                    {...register("serialNumber", { required: "Serial Number is required" })}
                    error={!!errors.serialNumber}
                    helperText={errors.serialNumber?.message}
                />

                {/* Price */}
                <TextField
                    margin="normal"
                    fullWidth
                    label="Purchase Price"
                    type="number"
                    {...register("purchasePrice", { required: "Price is required", min: 0 })}
                    error={!!errors.purchasePrice}
                />

                {/* Date */}
                <TextField
                    margin="normal"
                    fullWidth
                    label="Purchase Date"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    {...register("purchaseDate", { required: "Date is required" })}
                    error={!!errors.purchaseDate}
                />

                {/* Status Dropdown */}
                <TextField
                    select
                    margin="normal"
                    fullWidth
                    label="Status"
                    defaultValue={AssetStatus.Available}
                    inputProps={register("status")}
                >
                    <MenuItem value={AssetStatus.Available}>Available</MenuItem>
                    <MenuItem value={AssetStatus.Assigned}>Assigned</MenuItem>
                    <MenuItem value={AssetStatus.InRepair}>In Repair</MenuItem>
                </TextField>

                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    sx={{ mt: 3, mb: 2 }}
                    disabled={mutation.isPending}
                >
                    {mutation.isPending ? 'Creating...' : 'Create Asset'}
                </Button>
            </Box>
        </Paper>
    );
}