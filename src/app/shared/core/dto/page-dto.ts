export class PageDTO<U> {
  content: U[];
  number: number;
  totalElements!: number;
  totalPages!: number;
  size!: number;
  first!: boolean;
  last!: boolean;
  empty!: boolean;

  constructor() {
    this.content = [];
    this.number = 0;
  }
}
