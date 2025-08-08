import express from "express";
import { EngineerModel } from "../db/engineer";
import mongoose from "mongoose";

class EmployeeController {

    getAllEngineers = async (request: express.Request, response: express.Response) => {
        try {
            const engineers = await EngineerModel.find();
            return response.status(200).json({
                data: engineers
            })
        }
        catch (Error) {
            console.error(Error);
            return response.sendStatus(400);

        }
    }


    getEngineerById = async (request: express.Request, response: express.Response) => {
        try {
            const { id } = request.params;
            const engineer = await EngineerModel.findById(id);
            return response.status(200).json({
                data: engineer
            })
        }
        catch (Error) {
            response.sendStatus(400);
        }
    }


    createEngineer = async (request: express.Request, response: express.Response) => {
        try {
            const { name, email } = request.body;
            const engineer = new EngineerModel({
                name,
                email
            });
            return response.status(200).json({ message: "Engineer record created :)" });
        }
        catch (Error) {
            return response.sendStatus(400);
        }
    }


    updateEngineer = async (request: express.Request, response: express.Response) => {
        try {
            const { id } = request.params;
            const { name, email } = request.body;
            const engineer = await EngineerModel.findById(id);
            if (engineer) {
                engineer.name = name;
                engineer.email = email;
                await engineer.save();
                return response.status(200).json({ message: "Employee updated succesfully" })
            }
            return response.status(200).json({ message: "Engineer record created :)" });
        }
        catch (Error) {
            return response.sendStatus(400);
        }
    }

    deleteEngineer = async (request: express.Request, response: express.Response) => {
        try {
            const { id } = request.params;
            const engineer = await EngineerModel.findById(id);
            if (engineer) {
                engineer.deleteOne();
                return response.status(200).json({ message: "Engineer record deleted successfully" });
            }
            return response.sendStatus(400);
        }
        catch (Error) {
            return response.sendStatus(400);
        }
    }
}

export default new EmployeeController();