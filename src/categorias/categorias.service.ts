import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { Categoria } from './entities/categoria.entity';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private readonly repo: Repository<Categoria>,
  ) {}

  async create(dto: CreateCategoriaDto) {
    const nome = dto.nome.trim();
    if (await this.repo.existsBy({ nome })) {
      throw new ConflictException('Categoria já cadastrada');
    }
    return this.repo.save(this.repo.create({ nome }));
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const categoria = await this.repo.findOneBy({ id });
    if (!categoria) {
      throw new NotFoundException(`Categoria ${id} não existe`);
    }
    return categoria;
  }

  async update(id: number, dto: UpdateCategoriaDto) {
    const categoria = await this.findOne(id);
    return this.repo.save(this.repo.merge(categoria, dto));
  }

  async remove(id: number) {
    const categoria = await this.findOne(id);
    await this.repo.remove(categoria);
  }
}