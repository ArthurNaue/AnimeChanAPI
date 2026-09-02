export interface Quote {
  status: string;
  data: {
    content: string;
    anime: {
      id: number;
      name: string;
    };
    character: {
      id: number;
      name: string;
    };
  };
}
