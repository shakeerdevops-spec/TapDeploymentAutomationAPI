declare module 'pdf-creator-node' {
  interface Document {
    html: string;
    data: any;
    path?: string;
    type?: string;
  }

  interface Options {
    format?: string;
    orientation?: string;
    border?: string;
  }

  export function create(document: Document, options: Options): Promise<void>;
}

declare module 'json2csv' {
  export function parse(data: any[], options?: any): string;
}
