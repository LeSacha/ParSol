export class HttpBaseError<T = any> {
    statusCode: number;
    error: T;
    name: string;
    constructor(error: T, statusCode = 500) {
      this.error = error;
      this.name = this.constructor.name;
      this.statusCode = statusCode;
    }
  }
  
  export class BadRequestError extends HttpBaseError {
    constructor(message: string = `Bad Request`) {
      super(message, 400);
    }
  }
  
  export class UnauthorizedError extends HttpBaseError {
    constructor(message: string = `Unauthorized`) {
      super(message, 401);
    }
  }
  
  export class ForbiddenError extends HttpBaseError {
    constructor(message: string = `Forbidden`) {
      super(message, 403);
    }
  }
  
  export class MethodNotAllowedError extends HttpBaseError {
    constructor() {
      super(`Method Not Allowed`, 405);
    }
  }
  
  export class NotFoundError extends HttpBaseError<string> {
    constructor(entityName: string) {
      super(entityName, 404);
    }
  }
  
