import { Injectable } from '@nestjs/common';
import { AfterHook, Hook, UserSession } from '@thallesp/nestjs-better-auth';
import type { AuthContext } from 'better-auth';
import { ProfessionalsService } from '../professional.service';

interface ExtendedAuthContext extends AuthContext {
  context: {
    newSession?: UserSession;
  };
}

@Hook()
@Injectable()
export class CreateProfessionalHook {
  constructor(private readonly professionalsService: ProfessionalsService) {}

  @AfterHook('/sign-up/email')
  async handleEmail(ctx: ExtendedAuthContext) {
    const newSession = ctx?.context?.newSession;
    const user = newSession?.user;
    const session = newSession?.session;

    if (!user?.id || !user?.name || !session) return;

    const professional = await this.professionalsService.create(
      {
        name: user.name,
        userId: user.id,
      },
      newSession,
    );

    console.log(professional);
    return;
  }

  @AfterHook('/sign-up/oauth')
  async handleOauth(ctx: AuthContext) {
    const session = ctx?.session;
    const user = session?.user;

    if (!session || !user?.id || !user?.name) return;

    await this.professionalsService.create(
      {
        name: user.name,
        userId: user.id,
      },
      session,
    );
  }

  @AfterHook('/sign-up/magic-link')
  async handleMagicLink(ctx: AuthContext) {
    const session = ctx?.session;
    const user = session?.user;

    if (!session || !user?.id || !user?.name) return;

    await this.professionalsService.create(
      {
        name: user.name,
        userId: user.id,
      },
      session,
    );
  }
}
