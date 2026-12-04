import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriasModule } from '../categorias/categorias.module';
import { Gasto } from './entities/gasto.entity';
import { GastosController } from './gastos.controller';
import { GastosService } from './gastos.service';

@Module({
  imports: [TypeOrmModule.forFeature([Gasto]), CategoriasModule],
  controllers: [GastosController],
  providers: [GastosService],
})
export class GastosModule {}