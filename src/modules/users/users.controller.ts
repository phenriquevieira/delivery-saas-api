import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { CurrentTenant } from 'src/core/common/decorators/current-tenant.decorator';
import { UsersService } from './application/users.service';
import { CreateUserDto } from './presentation/dto/create-user.dto';
import { UpdateUserDto } from './presentation/dto/update-user.dto';

@ApiTags('Users')
@ApiBearerAuth()
@ApiSecurity('tenant-id')
@Controller('api/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Criar usuário' })
  create(@Body() dto: CreateUserDto, @CurrentTenant() tenantId?: string) {
    return this.usersService.create(dto, tenantId);
  }

  @Get()
  @ApiOperation({ summary: 'Listar usuários do tenant' })
  findAll(@CurrentTenant() tenantId?: string) {
    return this.usersService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar usuário por id' })
  findOne(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.usersService.findOne(id, tenantId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar usuário' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
    @CurrentTenant() tenantId?: string,
  ) {
    return this.usersService.update(id, dto, tenantId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover usuário' })
  remove(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.usersService.remove(id, tenantId);
  }
}
