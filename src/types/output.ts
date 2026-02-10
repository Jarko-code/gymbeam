export interface PickingOrderItem {
    productId: string;
    positionId: string;
}

export interface PickingOutput {
    pickingOrder: PickingOrderItem[];
    distance: number;
}
