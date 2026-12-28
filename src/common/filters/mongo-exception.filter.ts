import {
  ArgumentsHost,
  Catch,
  ConflictException,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class MongoExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const err = exception as {
      code?: number;
      keyValue?: Record<string, unknown>;
      cause?: { code?: number; keyValue?: Record<string, unknown> };
    };
    const code = err?.code ?? err?.cause?.code;
    const keyValue = err?.keyValue ?? err?.cause?.keyValue;

    if (code === 11000) {
      const conflict = new ConflictException({
        statusCode: 409,
        error: 'Conflict',
        message: 'Duplicate record violates a unique constraint',
        fields: keyValue ?? {},
      });
      return response.status(409).json(conflict.getResponse());
    }

    if (exception instanceof HttpException) {
      return response.status(exception.getStatus()).json(exception.getResponse());
    }

    return response.status(500).json({
      statusCode: 500,
      error: 'Internal Server Error',
      message: 'Unexpected error',
    });
  }
}
