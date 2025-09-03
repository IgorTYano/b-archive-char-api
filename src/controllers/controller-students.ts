import { Request, Response } from "express";
import {
  getStudentService,
  getStudentByIdService,
  registerStudentService,
  deleteStudentService,
  updateStudentService,
} from "../services/students-service";
import { badRequest } from "../utils/http-helper";

export const getStudent = async (req: Request, res: Response) => {
  const httpResponse = await getStudentService();

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getStudentById = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const httpResponse = await getStudentByIdService(id);

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const registerStudent = async (req: Request, res: Response) => {
  const bodyData = req.body;
  const httpResponse = await registerStudentService(bodyData);

  if (httpResponse) {
    res.status(httpResponse.statusCode).json(httpResponse.body);
  } else {
    const response = await badRequest();
    res.status(response.statusCode).json(response.body);
  }
};

export const deleteStudent = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const httpResponse = await deleteStudentService(id);

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updateStudent = async (req: Request, res: Response) => {
  const bodyData = req.body;
  const id = parseInt(req.params.id);
  const httpResponse = await updateStudentService(id, bodyData);

  res.status(httpResponse.statusCode).json(httpResponse.body);
};
