import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoriasService } from '../categorias/categorias.service';
import { CreateGastoDto } from './dto/create-gasto.dto';
import { UpdateGastoDto } from './dto/update-gasto.dto';
import { Gasto } from './entities/gasto.entity';

@Injectable()
export class GastosService {
  constructor(
    @InjectRepository(Gasto)
    private readonly repo: Repository<Gasto>,
    private readonly categorias: CategoriasService,
  ) {}

  async create(dto: CreateGastoDto) {
    if (dto.categoriaId) {
      await this.categorias.findOne(dto.categoriaId); // 404 se não existir
    }
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ relations: { categoria: true } });
  }

  async findOne(id: number) {
    const gasto = await this.repo.findOne({
      where: { id },
      relations: { categoria: true },
    });
    if (!gasto) {
      throw new NotFoundException(`Gasto ${id} não existe`);
    }
    return gasto;
  }

  async update(id: number, dto: UpdateGastoDto) {
    const gasto = await this.repo.findOneBy({ id });
    if (!gasto) {
      throw new NotFoundException(`Gasto ${id} não existe`);
    }
    if (dto.categoriaId) {
      await this.categorias.findOne(dto.categoriaId);
    }
    await this.repo.save(this.repo.merge(gasto, dto));
    return this.findOne(id);
  }

  async remove(id: number) {
    const gasto = await this.findOne(id);
    await this.repo.remove(gasto);
  }
}