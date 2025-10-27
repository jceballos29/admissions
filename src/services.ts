import axiosInstance, { axiosPublic, setAuthToken, } from './axios'
import type { Admission, Contract, LoginResponse, Patient, Response, User } from './types'

interface Credentials {
  email: string
  password: string
}

export const loginRequest = async (credentials: Credentials): Promise<LoginResponse> => {
  const res = await axiosPublic.post('/auth/login', credentials)
  const data: LoginResponse = res.data
  if (data?.token) {
    setAuthToken(data.token)
  }
  return data
}

export const profile = async (): Promise<User> => {
  const res = await axiosInstance.get('/auth/me')
  return res.data
}

export const logoutRequest = () => {
  setAuthToken(null)
}


export const getPatients = async (): Promise<Response<Patient[]>> => {
  const res = await axiosInstance.get('/patients?take=1000')
  return res.data;
}

export const getAdmissions = async (): Promise<Response<Admission[]>> => {
  const res = await axiosInstance.get('/admissions?take=1000')
  return res.data;
}

export const getContracts = async (): Promise<Response<Contract[]>> => {
  const res = await axiosInstance.get('/contracts?take=1000')
  return res.data;
}