import StudentModel from "../models/student-model";
import fs from "fs/promises";

const loadRepository = async () => {
  const data = JSON.parse(
    await fs.readFile("./src/data/student-database.json", "utf-8")
  );

  return data;
};

export const getAllStudents = async (): Promise<StudentModel[]> => {
  return await loadRepository();
};

export const getStudentById = async (
  id: number
): Promise<StudentModel | undefined> => {
  const database = await loadRepository();

  return database.find((student: StudentModel) => student.id === id);
};

export const insertStudent = async (student: StudentModel) => {
  const database = await loadRepository();
  database.push(student);
};

export const deleteStudentById = async (id: number) => {
  const database = await loadRepository();
  const index = database.findIndex(
    (student: StudentModel) => student.id === id
  );

  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }

  return false;
};

export const updateStudent = async (
  id: number,
  studentData: Partial<StudentModel>
) => {
  const database = await loadRepository();
  const index = database.findIndex(
    (student: StudentModel) => student.id === id
  );

  if (index !== -1) {
    const updatedStudent = { ...database[index], ...studentData, id };
    database[index] = updatedStudent;
    
    return updatedStudent;
  }
};
