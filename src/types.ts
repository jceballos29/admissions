export interface LoginResponse {
  token: string;
  user: User;
}

export interface User {
  id: string;
  createdAt: string;
  updatedAt: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  mailingAddress: string;
  isInvited: boolean | null;
  isActive: boolean;
  allFilled: boolean;
  emailVerified: boolean;
  role: Role;
  company?: Company;
}

export interface Role {
  id: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string | null;
  updatedBy: string | null;
  deletedAt: string | null;
  status: string | null;
  name: string;
  description: string | null;
}

export interface Company {
  id: string;
  commercialName: string;
  identification: string;
  email: string;
}

export interface Patient {
  id: string;
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
  identification: string;
  expeditionIdentification: string;
  firstName: string;
  secondName: string;
  lastName: string;
  secondLastName: string;
  gender: string;
  bornGender: string;
  address: string;
  phone: string;
  birthDate: string; // ISO date
  ethnicity: string;
  educationalLevel: string;
  nationality: string;
  zone: string;
  maritalStatus: string;
  userType: string;
  level: string;
  email: string;
  contactPhone: string;
  contactRelationship: string;
  bloodType: string;
  note: string;
}

export interface Contract {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  number: string;
  totalValue: number;
  monthValue: number;
  aside: number;
  contactInfo: string;
  startDate: string; // ISO date
  endDate: string; // ISO date
  contractObject: string;
  description: string;
  suspendByValue: boolean;
  suspendByDate: boolean;
  invoiceByEvent: boolean;
  invoiceGroup: boolean;
  allowCopayment: boolean;
  authorizationRequired: boolean;
  amountAlert: number;
  isParticular: boolean;
  contractType: string;
  coverage: string;
  creditDays: number;
}

export interface Admission {
  id: string;
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
  number: number;
  authorization: string;
  escort: string;
  escortPhone: string;
  checkInTime: string; // ISO datetime
  checkOutTime: string; // ISO datetime
  age: string;
  isBillable: boolean;
  isCanceled: boolean;
  incapacity: boolean;
  wasBilled: boolean;
  patient: Patient;
  contract: Contract;
}

export interface Meta {
  page: number;
  take: number;
  itemCount: number;
  pageCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface Response<T> {
  data: T,
  meta: Meta
}