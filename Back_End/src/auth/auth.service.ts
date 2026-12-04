import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity';
import { CadastroDto } from './dto/cadastro.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarios: Repository<Usuario>,
    private readonly jwt: JwtService,
  ) {}

  async cadastrar(dto: CadastroDto) {
    if (await this.usuarios.existsBy({ email: dto.email })) {
      throw new ConflictException('E-mail já cadastrado');
    }
    const senha = await bcrypt.hash(dto.senha, 10);
    const usuario = await this.usuarios.save(
      this.usuarios.create({ ...dto, senha }),
    );
    return { id: usuario.id, nome: usuario.nome, email: usuario.email };
  }

  async login({ email, senha }: LoginDto) {
    const usuario = await this.usuarios.findOne({
      where: { email },
      select: { id: true, email: true, senha: true },
    });
    if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
      throw new UnauthorizedException('E-mail ou senha inválidos');
    }
    const payload = { sub: usuario.id, email: usuario.email };
    return { access_token: await this.jwt.signAsync(payload) };
  }
}