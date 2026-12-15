export class UpdateBookingDto {
  room?: 'R301' | 'R302' | 'R401' | 'R402';
  bookedBy?: string;
  date?: string;
  startHour?: number;
  hours?: number;
}
