import { z } from 'zod';

export const DateStringSchema = z
  .string({ error: 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD' })
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD')
  .refine((value) => {
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year
      && date.getUTCMonth() === month - 1
      && date.getUTCDate() === day;
  }, 'ไม่มีวันที่นี้อยู่จริงในปฏิทิน');

export const BookingRoomSchema = z.enum([
  'R301',
  'R302',
  'R401',
  'R402',
]);

const BookingFieldsSchema = z.object({
  room: BookingRoomSchema,
  bookedBy: z.string({ error: 'ต้องระบุชื่อผู้จอง' })
    .trim()
    .min(1, 'bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ')
    .max(80, 'bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ'),
  date: DateStringSchema,
  startHour: z.number({ error: 'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18' })
    .int('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18')
    .min(8, 'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18')
    .max(18, 'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18'),
  hours: z.number({ error: 'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4' })
    .int('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4')
    .min(1, 'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4')
    .max(4, 'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4'),
});

export const CreateBookingSchema = BookingFieldsSchema.refine(
  (data) => data.startHour + data.hours <= 20,
  {
    message: 'เวลาสิ้นสุดการจองต้องไม่เกิน 20 นาฬิกา',
  },
);

export const UpdateBookingSchema = BookingFieldsSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) => data.startHour === undefined
      || data.hours === undefined
      || data.startHour + data.hours <= 20,
    {
      message: 'เวลาสิ้นสุดการจองต้องไม่เกิน 20 นาฬิกา',
    },
  );

export const QueryBookingsSchema = z.object({
  room: BookingRoomSchema.optional(),
  date: DateStringSchema.optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 50')
    .max(50, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 50')
    .default(10),
});

export const SearchBookingsSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
