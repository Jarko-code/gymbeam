export interface StartingPosition {
    x: number;
    y: number;
    z: number;
}

export interface PickingInput {
    products: string[];
    startingPosition: StartingPosition;
}
