import { PickType } from '@nestjs/swagger';
import { CadastroDto } from './cadastro.dto';

export class LoginDto extends PickType(CadastroDto, ['email', 'senha']) {}