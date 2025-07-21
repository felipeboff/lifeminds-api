import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { z, ZodTypeAny } from 'zod';

@Injectable()
export class ZodValidationPipe<T extends ZodTypeAny> implements PipeTransform {
  constructor(private schema: T) {}

  transform(value: unknown): z.infer<T> {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      console.log(result.error.errors);
      throw new BadRequestException({
        message: 'Validation failed',
        error: result.error.errors.reduce<Record<string, string>>(
          (acc, err) => {
            const key = err.path.join('.');
            acc[key] = err.message;
            return acc;
          },
          {},
        ),
      });
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return result.data;
  }
}
