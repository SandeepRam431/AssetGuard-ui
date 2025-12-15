export interface AssetFormValues {
    name: string;
    serialNumber: string;
    purchasePrice: number;
    purchaseDate: string; // ISO String for Date
    status: number; // Enum: 0=Available, 1=Assigned, etc.
}

export interface Asset {
    id: string;
    name: string;
    serialNumber: string;
    purchasePrice: number;
    purchaseDate: string;
    status: string;
}

// Matches the backend Enum
export const AssetStatus = {
    Available: 0,
    Assigned: 1,
    InRepair: 2,
    Retired: 3,
    Lost: 4
} as const;

export type AssetStatus = typeof AssetStatus[keyof typeof AssetStatus];