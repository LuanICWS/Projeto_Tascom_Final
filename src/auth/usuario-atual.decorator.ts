import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export type PayloadJwt = { sub: number; email: string };

export const UsuarioAtual = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): PayloadJwt =>
    ctx.switchToHttp().getRequest().user,
);