import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { CreateGastoDto } from './dto/create-gasto.dto';
import { UpdateGastoDto } from './dto/update-gasto.dto';
import { Gasto } from './entities/gasto.entity';
import { GastosService } from './gastos.service';

@ApiTags('gastos')
@ApiBearerAuth()
@ApiUnauthorizedResponse({ description: 'Token ausente ou inválido' })
@UseGuards(AuthGuard)
@Controller('gastos')
export class GastosController {
  constructor(private readonly gastosService: GastosService) {}

  @Post()
  @ApiOperation({ summary: 'Cria um gasto' })
  @ApiCreatedResponse({ type: Gasto })
  @ApiNotFoundResponse({ description: 'Categoria não existe' })
  create(@Body() dto: CreateGastoDto) {
    return this.gastosService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lista todos os gastos, com a categoria de cada um' })
  @ApiOkResponse({ type: [Gasto] })
  findAll() {
    return this.gastosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca um gasto pelo id' })
  @ApiOkResponse({ type: Gasto })
  @ApiNotFoundResponse({ description: 'Gasto não existe' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.gastosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Altera um gasto' })
  @ApiOkResponse({ type: Gasto })
  @ApiNotFoundResponse({ description: 'Gasto ou categoria não existe' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateGastoDto) {
    return this.gastosService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Apaga um gasto' })
  @ApiOkResponse({ description: 'Gasto apagado' })
  @ApiNotFoundResponse({ description: 'Gasto não existe' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.gastosService.remove(id);
  }
}