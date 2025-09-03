import StudentModel from "../models/student-model";
import {
  deleteStudentById,
  getAllStudents,
  getStudentById,
  insertStudent,
  updateStudent,
} from "../repositories/students-repository";
import * as httpResponse from "../utils/http-helper";

export const getStudentService = async () => {
  const data = await getAllStudents();

  if (!data) {
    return await httpResponse.noContent();
  } else {
    return await httpResponse.ok(data);
  }
};

export const getStudentByIdService = async (id: number) => {
  const data = await getStudentById(id);

  if (!data) {
    return await httpResponse.noContent();
  } else {
    return await httpResponse.ok(data);
  }
};

export const registerStudentService = async (student: StudentModel) => {
  if (Object.keys(student).length !== 0) {
    await insertStudent(student);
    return await httpResponse.created();
  } else {
    return await httpResponse.badRequest();
  }
};

export const deleteStudentService = async (id: number) => {
  const isDeleted = await deleteStudentById(id);

  if (isDeleted) {
    return await httpResponse.ok({ message: "deleted" });
  } else {
    return await httpResponse.badRequest();
  }
};

export const updateStudentService = async (
  id: number,
  studentData: Partial<StudentModel>
) => {
  const updatedStudent = await updateStudent(id, studentData);

  if (!updatedStudent) {
    return await httpResponse.notFound();
  }

  return await httpResponse.ok(updatedStudent);
};
