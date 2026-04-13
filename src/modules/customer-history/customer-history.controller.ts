import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { CurrentTenant } from 'src/core/common/decorators/current-tenant.decorator';
import { requireTenant } from 'src/core/common/utils/require-tenant.util';
import { CustomerHistoryService } from './application/customer-history.service';
import { CreateCustomerHistoryDto } from './presentation/dto/create-customer-history.dto';
import { UpdateCustomerHistoryDto } from './presentation/dto/update-customer-history.dto';

@ApiTags('Customer History')
@ApiBearerAuth()
@ApiSecurity('tenant-id')
@Controller('api/customer-history')
export class CustomerHistoryController {
  constructor(private readonly customerHistoryService: CustomerHistoryService) {}

  @Post()
  @ApiOperation({ summary: 'Criar registro no histórico do cliente' })
  create(
    @Body() dto: CreateCustomerHistoryDto,
    @CurrentTenant() tenantId?: string,
  ) {
    return this.customerHistoryService.create(dto, requireTenant(tenantId));
  }

  @Get()
  @ApiOperation({ summary: 'Listar histórico do cliente' })
  findAll(@CurrentTenant() tenantId?: string) {
    return this.customerHistoryService.findAll(requireTenant(tenantId));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar item do histórico por id' })
  findOne(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.customerHistoryService.findOne(id, requireTenant(tenantId));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar item do histórico' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateCustomerHistoryDto,
    @CurrentTenant() tenantId?: string,
  ) {
    return this.customerHistoryService.update(id, dto, requireTenant(tenantId));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover item do histórico' })
  remove(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.customerHistoryService.remove(id, requireTenant(tenantId));
  }
}
