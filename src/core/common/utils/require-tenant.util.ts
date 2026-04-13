import { BadRequestException } from '@nestjs/common';

export function requireTenant(tenantId?: string) {
  if (!tenantId) {
    throw new BadRequestException(
      'Informe o tenant via token com restaurantId ou header x-tenant-id',
    );
  }

  return tenantId;
}
