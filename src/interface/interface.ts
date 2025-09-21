export interface Product  {
  id: number;
  title: string;
  image: string;
  content: string;
  price: number;
  quantity?: number;
};
export interface Action{
    type:string,
    payload:any
}