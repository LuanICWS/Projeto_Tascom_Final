import { PickType } from '@nestjs/mapped-types';
import { CadastroDto } from './cadastro.dto';

export class LoginDto extends PickType(CadastroDto, ['email', 'senha']) {}  