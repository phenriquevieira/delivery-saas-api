import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { CurrentTenant } from 'src/core/common/decorators/current-tenant.decorator';
import { requireTenant } from 'src/core/common/utils/require-tenant.util';
import { OrdersService } from './application/orders.service';
import { CreateOrderDto } from './presentation/dto/create-order.dto';
import { UpdateOrderDto } from './presentation/dto/update-order.dto';

@ApiTags('Orders')
@ApiBearerAuth()
@ApiSecurity('tenant-id')
@Controller('api/orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Criar venda/pedido' })
  create(@Body() dto: CreateOrderDto, @CurrentTenant() tenantId?: string) {
    return this.ordersService.create(dto, requireTenant(tenantId));
  }

  @Get()
  @ApiOperation({ summary: 'Listar vendas/pedidos' })
  findAll(@CurrentTenant() tenantId?: string) {
    return this.ordersService.findAll(requireTenant(tenantId));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar venda/pedido por id' })
  findOne(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.ordersService.findOne(id, requireTenant(tenantId));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar venda/pedido' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateOrderDto,
    @CurrentTenant() tenantId?: string,
  ) {
    return this.ordersService.update(id, dto, requireTenant(tenantId));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover venda/pedido' })
  remove(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.ordersService.remove(id, requireTenant(tenantId));
  }
}
