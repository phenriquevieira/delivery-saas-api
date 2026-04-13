import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateCouponDto } from '../presentation/dto/create-coupon.dto';
import { UpdateCouponDto } from '../presentation/dto/update-coupon.dto';

@Injectable()
export class CouponsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateCouponDto, tenantId: string) {
    return this.prisma.coupon.create({
      data: {
        ...dto,
        restaurantId: tenantId,
        expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : undefined,
      },
    });
  }

  findAll(tenantId: string) {
    return this.prisma.coupon.findMany({
      where: { restaurantId: tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string, tenantId: string) {
    return this.prisma.coupon.findFirst({
      where: { id, restaurantId: tenantId },
    });
  }

  async update(id: string, dto: UpdateCouponDto, tenantId: string) {
    await this.prisma.coupon.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.coupon.update({
      where: { id },
      data: {
        ...dto,
        expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : dto.expiresAt,
      },
    });
  }

  async remove(id: string, tenantId: string) {
    await this.prisma.coupon.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.coupon.delete({ where: { id } });
  }
}
