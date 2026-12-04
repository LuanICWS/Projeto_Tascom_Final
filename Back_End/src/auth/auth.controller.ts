import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { CadastroDto } from './dto/cadastro.dto';
import { LoginDto } from './dto/login.dto';
import { UsuarioAtual } from './usuario-atual.decorator';
import type { PayloadJwt } from './usuario-atual.decorator';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('cadastro')
  @ApiOperation({ summary: 'Cadastra um usuário' })
  @ApiCreatedResponse({ description: 'Usuário criado (id, nome e email)' })
  @ApiConflictResponse({ description: 'E-mail já cadastrado' })
  cadastrar(@Body() dto: CadastroDto) {
    return this.auth.cadastrar(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Faz login e devolve o token JWT' })
  @ApiOkResponse({ description: 'Devolve o access_token' })
  @ApiUnauthorizedResponse({ description: 'E-mail ou senha inválidos' })
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @Get('perfil')
  @ApiOperation({ summary: 'Mostra os dados do usuário logado' })
  @ApiOkResponse({ description: 'Dados do token (sub e email)' })
  @ApiUnauthorizedResponse({ description: 'Token ausente ou inválido' })
  perfil(@UsuarioAtual() usuario: PayloadJwt) {
    return usuario;
  }
}