export type TSubCategory = {
  id: number;
  subCategory: string;
};

export type TCategory = {
  id: number;
  category: string;
  subCategories: TSubCategory[];
};