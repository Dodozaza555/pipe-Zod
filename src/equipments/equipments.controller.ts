import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode, Param,
  ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

const types = ['camera', 'laptop', 'sensor', 'projector'];
const statuses = ['available', 'borrowed', 'repair'];

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly service: EquipmentsService) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (type && !types.includes(type)) throw new BadRequestException('type ต้องเป็น camera, laptop, sensor หรือ projector');
    if (status && !statuses.includes(status)) throw new BadRequestException('status ต้องเป็น available, borrowed หรือ repair');
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 50) throw new BadRequestException('limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50');
    return this.service.findAll(type, status, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q?.trim()) throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    return { data: this.service.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    this.validateCreate(dto);
    return this.service.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEquipmentDto) {
    this.validateUpdate(dto);
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.service.remove(id);
  }

  private validateCreate(dto: CreateEquipmentDto) {
    const allowed = ['name', 'type', 'status', 'pricePerDay', 'year'];
    if (!dto || allowed.some((key) => !(key in dto))) throw new BadRequestException('ข้อมูลอุปกรณ์ไม่ครบถ้วน');
    if (Object.keys(dto).some((key) => !allowed.includes(key))) throw new BadRequestException('มีเขตข้อมูลที่ไม่อนุญาต');
    this.validateFields(dto);
  }

  private validateUpdate(dto: UpdateEquipmentDto) {
    if (!dto || typeof dto !== 'object') throw new BadRequestException('ข้อมูลแก้ไขต้องเป็นอ็อบเจกต์');
    if (Object.keys(dto).length === 0) throw new BadRequestException('ต้องส่งเขตข้อมูลอย่างน้อยหนึ่งเขต');
    if (Object.keys(dto).some((key) => !['name', 'type', 'status', 'pricePerDay', 'year'].includes(key))) throw new BadRequestException('มีเขตข้อมูลที่ไม่อนุญาต');
    this.validateFields(dto);
  }

  private validateFields(dto: Partial<CreateEquipmentDto>) {
    if (dto.name !== undefined && (typeof dto.name !== 'string' || dto.name.length < 1 || dto.name.length > 120)) throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
    if (dto.type !== undefined && !types.includes(dto.type)) throw new BadRequestException('type ต้องเป็น camera, laptop, sensor หรือ projector');
    if (dto.status !== undefined && !statuses.includes(dto.status)) throw new BadRequestException('status ต้องเป็น available, borrowed หรือ repair');
    if (dto.pricePerDay !== undefined && (!Number.isInteger(dto.pricePerDay) || dto.pricePerDay < 0 || dto.pricePerDay > 5000)) throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
    if (dto.year !== undefined && (!Number.isInteger(dto.year) || dto.year < 2550 || dto.year > 2569)) throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
  }
}
