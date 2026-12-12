import { Client } from "@prefecthq/fastmcp-ts/client";
import type { Task } from "./services/task.js";
import type { TaskPriority, TaskStatus } from "./db/schema.js";

export const client = await Client.connect('http://127.0.0.1:3000/mcp');

export const createTaskUsingMCP = async () => {
    await client.callTool('create-task',{
        title:"Task1",
        description:"des1",
        status:"todo",
        priority:"medium"
    });
}

// export const updateTaskDetailsUsingMCP = async (id:string, task : Partial<Pick<Task,"title" | "description" | "status" | "priority">>) => {
export const updateTaskDetailsUsingMCP = async(
    id: string,
    title?: string,
    description?: string,
    status?: (typeof TaskStatus.enumValues)[number],
    priority?: (typeof TaskPriority.enumValues)[number]
) => {
   await client.callTool('update-task',
        {
            id, 
            title,
            description,
            status,
            priority
        }
    );
}

export type UpdateTaskId = {
    id : string
}

export type UpdateTask = {
    title?: string,
    description?: string,
    status?: (typeof TaskStatus.enumValues)[number],
    priority?: (typeof TaskPriority.enumValues)[number]
}

export const getAllTasksUsingMCP = async () => {
    const result = await client.callTool('get-tasks');

    if(result.content[0]?.type === "text")
    {
        const jsonData = await JSON.parse(result.content[0].text);
        console.log(jsonData);
    }
    else{
        console.log("This response is not type text");
    }
   
}

export const deleteTaskUsingMCP = async (id: string) => {
    await client.callTool('delete-task', {id});
}

