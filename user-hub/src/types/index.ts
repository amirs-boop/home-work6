export interface ICompany {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface IUser {
  id: number;
  name: string;
  email: string;
  company: ICompany;
}

export interface IPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}
