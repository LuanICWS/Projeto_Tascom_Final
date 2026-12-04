import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CadastroDto {
  @IsString({ message: 'nome deve ser um texto' })
  @IsNotEmpty({ message: 'nome é obrigatório' })
  @MaxLength(100, { message: 'nome aceita até 100 caracteres' })
  nome: string;

  @IsEmail({}, { message: 'email inválido' })
  email: string;

  @IsString({ message: 'senha deve ser um texto' })
  @MinLength(8, { message: 'senha precisa ter no mínimo 8 caracteres' })
  senha: string;
}