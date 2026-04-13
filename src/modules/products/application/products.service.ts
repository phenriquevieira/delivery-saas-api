import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateProductDto } from '../presentation/dto/create-product.dto';
import { UpdateProductDto } from '../presentation/dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateProductDto, tenantId: string) {
    return this.prisma.product.create({
      data: {
        ...dto,
        price: dto.price,
        restaurantId: tenantId,
      },
    });
  }

  findAll(tenantId: string) {
    return this.prisma.product.findMany({
      where: { restaurantId: tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string, tenantId: string) {
    return this.prisma.product.findFirst({
      where: { id, restaurantId: tenantId },
    });
  }

  async update(id: string, dto: UpdateProductDto, tenantId: string) {
    await this.prisma.product.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.product.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string, tenantId: string) {
    await this.prisma.product.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.product.delete({ where: { id } });
  }
}
