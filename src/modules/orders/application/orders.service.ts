import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateOrderDto } from '../presentation/dto/create-order.dto';
import { UpdateOrderDto } from '../presentation/dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateOrderDto, tenantId: string) {
    const subtotal = dto.items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0,
    );

    const discountAmount = dto.discountAmount ?? 0;
    const deliveryFee = dto.deliveryFee ?? 0;
    const totalAmount = subtotal - discountAmount + deliveryFee;

    return this.prisma.order.create({
      data: {
        restaurantId: tenantId,
        customerId: dto.customerId,
        addressId: dto.addressId,
        couponId: dto.couponId,
        paymentMethodId: dto.paymentMethodId,
        externalReference: dto.externalReference,
        status: dto.status,
        paymentStatus: dto.paymentStatus,
        subtotal,
        discountAmount,
        deliveryFee,
        totalAmount,
        notes: dto.notes,
        items: {
          create: dto.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.quantity * item.unitPrice,
            notes: item.notes,
          })),
        },
      },
      include: {
        items: true,
        customer: true,
        paymentMethod: true,
        coupon: true,
      },
    });
  }

  findAll(tenantId: string) {
    return this.prisma.order.findMany({
      where: { restaurantId: tenantId },
      include: {
        items: true,
        customer: true,
        address: true,
        paymentMethod: true,
        coupon: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string, tenantId: string) {
    return this.prisma.order.findFirst({
      where: { id, restaurantId: tenantId },
      include: {
        items: true,
        customer: true,
        address: true,
        paymentMethod: true,
        coupon: true,
      },
    });
  }

  async update(id: string, dto: UpdateOrderDto, tenantId: string) {
    await this.prisma.order.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    const items = dto.items;
    const subtotal = items
      ? items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
      : undefined;
    const discountAmount = dto.discountAmount ?? 0;
    const deliveryFee = dto.deliveryFee ?? 0;

    return this.prisma.$transaction(async (tx) => {
      if (items) {
        await tx.orderItem.deleteMany({ where: { orderId: id } });
      }

      return tx.order.update({
        where: { id },
        data: {
          customerId: dto.customerId,
          addressId: dto.addressId,
          couponId: dto.couponId,
          paymentMethodId: dto.paymentMethodId,
          externalReference: dto.externalReference,
          status: dto.status,
          paymentStatus: dto.paymentStatus,
          notes: dto.notes,
          subtotal,
          discountAmount: dto.discountAmount,
          deliveryFee: dto.deliveryFee,
          totalAmount:
            subtotal !== undefined
              ? subtotal - discountAmount + deliveryFee
              : undefined,
          items: items
            ? {
                create: items.map((item) => ({
                  productId: item.productId,
                  quantity: item.quantity,
                  unitPrice: item.unitPrice,
                  totalPrice: item.quantity * item.unitPrice,
                  notes: item.notes,
                })),
              }
            : undefined,
        },
        include: {
          items: true,
          customer: true,
          address: true,
          paymentMethod: true,
          coupon: true,
        },
      });
    });
  }

  async remove(id: string, tenantId: string) {
    await this.prisma.order.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.order.delete({ where: { id } });
  }
}
