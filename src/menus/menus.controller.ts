import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode, Param,
  ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';

const categories = ['rice', 'noodle', 'drink', 'dessert'];

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly service: MenusService) {}

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    let maxPriceNumber: number | undefined;
    if (maxPrice !== undefined) {
      maxPriceNumber = Number(maxPrice);
      if (!Number.isInteger(maxPriceNumber) || maxPriceNumber < 0) throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 50) throw new BadRequestException('limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50');
    return this.service.findAll(shop, maxPriceNumber, pageNumber, limitNumber);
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
  create(@Body() dto: CreateMenuDto) {
    this.validateCreate(dto);
    return this.service.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMenuDto) {
    this.validateUpdate(dto);
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.service.remove(id);
  }

  private validateCreate(dto: CreateMenuDto) {
    const allowed = ['name', 'shop', 'category', 'price', 'spicyLevel'];
    if (!dto || allowed.some((key) => !(key in dto))) throw new BadRequestException('ข้อมูลเมนูไม่ครบถ้วน');
    if (Object.keys(dto).some((key) => !allowed.includes(key))) throw new BadRequestException('มีเขตข้อมูลที่ไม่อนุญาต');
    this.validateFields(dto);
  }

  private validateUpdate(dto: UpdateMenuDto) {
    if (!dto || typeof dto !== 'object') throw new BadRequestException('ข้อมูลแก้ไขต้องเป็นอ็อบเจกต์');
    if (Object.keys(dto).length === 0) throw new BadRequestException('ต้องส่งเขตข้อมูลอย่างน้อยหนึ่งเขต');
    if (Object.keys(dto).some((key) => !['name', 'shop', 'category', 'price', 'spicyLevel'].includes(key))) throw new BadRequestException('มีเขตข้อมูลที่ไม่อนุญาต');
    this.validateFields(dto);
  }

  private validateFields(dto: Partial<CreateMenuDto>) {
    if (dto.name !== undefined && (typeof dto.name !== 'string' || dto.name.length < 1 || dto.name.length > 120)) throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
    if (dto.shop !== undefined && (typeof dto.shop !== 'string' || dto.shop.length < 1 || dto.shop.length > 60)) throw new BadRequestException('shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ');
    if (dto.category !== undefined && !categories.includes(dto.category)) throw new BadRequestException('category ต้องเป็น rice, noodle, drink หรือ dessert');
    if (dto.price !== undefined && (!Number.isInteger(dto.price) || dto.price < 10 || dto.price > 500)) throw new BadRequestException('price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500');
    if (dto.spicyLevel !== undefined && (!Number.isInteger(dto.spicyLevel) || dto.spicyLevel < 0 || dto.spicyLevel > 5)) throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5');
  }
}
