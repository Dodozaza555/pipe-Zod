export class UpdateEquipmentDto {
  name?: string;
  type?: 'camera' | 'laptop' | 'sensor' | 'projector';
  status?: 'available' | 'borrowed' | 'repair';
  pricePerDay?: number;
  year?: number;
}
