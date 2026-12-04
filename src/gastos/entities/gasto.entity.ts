import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Categoria } from '../../categorias/entities/categoria.entity';

@Entity('gastos')
export class Gasto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  descricao: string;

  @Column({ type: 'real' })
  valor: number;

  @Column({ length: 10 })
  data: string;

  @ManyToOne(() => Categoria, (categoria) => categoria.gastos, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'categoriaId' })
  categoria?: Categoria;

  @Column({ nullable: true })
  categoriaId?: number;
}