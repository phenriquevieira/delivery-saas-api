import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { CurrentTenant } from 'src/core/common/decorators/current-tenant.decorator';
import { requireTenant } from 'src/core/common/utils/require-tenant.util';
import { PaymentMethodsService } from './application/payment-methods.service';
import { CreatePaymentMethodDto } from './presentation/dto/create-payment-method.dto';
import { UpdatePaymentMethodDto } from './presentation/dto/update-payment-method.dto';

@ApiTags('Payment Methods')
@ApiBearerAuth()
@ApiSecurity('tenant-id')
@Controller('api/payment-methods')
export class PaymentMethodsController {
  constructor(private readonly paymentMethodsService: PaymentMethodsService) {}

  @Post()
  @ApiOperation({ summary: 'Criar forma de pagamento' })
  create(@Body() dto: CreatePaymentMethodDto, @CurrentTenant() tenantId?: string) {
    return this.paymentMethodsService.create(dto, requireTenant(tenantId));
  }

  @Get()
  @ApiOperation({ summary: 'Listar formas de pagamento' })
  findAll(@CurrentTenant() tenantId?: string) {
    return this.paymentMethodsService.findAll(requireTenant(tenantId));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar forma de pagamento por id' })
  findOne(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.paymentMethodsService.findOne(id, requireTenant(tenantId));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar forma de pagamento' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePaymentMethodDto,
    @CurrentTenant() tenantId?: string,
  ) {
    return this.paymentMethodsService.update(id, dto, requireTenant(tenantId));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover forma de pagamento' })
  remove(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.paymentMethodsService.remove(id, requireTenant(tenantId));
  }
}
