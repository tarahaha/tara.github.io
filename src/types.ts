export type Word = {
  id: string;
  emoji: string;
  english: string;
  chinese: string;
};

export type SubCategory = {
  id: string;
  emoji: string;
  english: string;
  chinese: string;
  words: Word[];
};

export type Category = {
  id: string;
  name: string;
  subCategories: SubCategory[];
};
