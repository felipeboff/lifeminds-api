import { Injectable } from '@nestjs/common';
import { AfterHook, Hook, UserSession } from '@thallesp/nestjs-better-auth';
import type { AuthContext } from 'better-auth';
import { ProfessionalsService } from '../professional.service';

let professionalsServiceRef: ProfessionalsService;

interface ExtendedAuthContext extends AuthContext {
  context: {
    newSession?: UserSession;
  };
}

@Hook()
@Injectable()
export class CreateProfessionalHook {
  constructor(private readonly professionalsService: ProfessionalsService) {
    professionalsServiceRef = professionalsService;
  }

  @AfterHook('/sign-up/email')
  public async handleEmail(ctx: ExtendedAuthContext) {
    await handleSession(ctx.context?.newSession);
  }

  @AfterHook('/sign-up/oauth')
  public async handleOauth(ctx: ExtendedAuthContext) {
    await handleSession(ctx.context?.newSession);
  }

  @AfterHook('/sign-up/magic-link')
  public async handleMagicLink(ctx: ExtendedAuthContext) {
    await handleSession(ctx.context?.newSession);
  }
}

async function handleSession(session?: UserSession) {
  const user = session?.user;
  if (!session || !user?.id || !user?.name) return;

  await professionalsServiceRef.create(
    {
      name: user.name,
      userId: user.id,
    },
    session,
  );
}
