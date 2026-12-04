import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateGastoDto {
  @IsString({ message: 'descricao deve ser um texto' })
  @IsNotEmpty({ message: 'descricao é obrigatória' })
  @MaxLength(100, { message: 'descricao aceita até 100 caracteres' })
  descricao: string;

  @IsNumber({}, { message: 'valor deve ser um número' })
  @IsPositive({ message: 'valor deve ser maior que zero' })
  valor: number;

  @IsDateString({}, { message: 'data deve estar no formato 2026-12-02' })
  data: string;

  @IsOptional()
  @IsInt({ message: 'categoriaId deve ser um inteiro' })
  categoriaId?: number;
}