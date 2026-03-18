export interface Sandwich {
  id: string;
  createdAt: string;
  bread: string | null;
  sauce: string[];
  cheese: string[];
  filling: string[];
}
