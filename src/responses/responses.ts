export class HttpBaseResponse<T = any,D=any> {
    data:D;  
    statusCode: number;
    response: T;
    name: string;
    date:string;
    constructor(data:D,response: T, statusCode:number) {
      this.data = data;
      this.response = response;
      this.name = this.constructor.name;
      this.statusCode = statusCode;
      this.date = new Date().toISOString()
    }
  }
  
  export class GetResponse<D> extends HttpBaseResponse {
    constructor(data:D,message: string = `OK`) {
      super(data,message, 200);
    }
  }
  export class CreatedResponse<D> extends HttpBaseResponse {
    constructor(data:D,message: string = `Created`) {
      super(data,message, 201);
    }
  }  
  
  export class NoContentResponse<D> extends HttpBaseResponse {
    constructor(data:D,message: string = `No content`) {
      super(data,message, 204);
    }
  }  

  
