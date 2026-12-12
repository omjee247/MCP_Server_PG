import { FastMCP } from '@prefecthq/fastmcp-ts/server'
import { z } from 'zod'
import { createTasks, deleteTask, getAllTasks, updateTaskDetails } from './services/task.js';

const mcpServer = new FastMCP({ name: 'task-manager-server', version: '1.0.0' })


mcpServer.tool({  
    name: 'create-task',
    description: 'Create a new task',
    input: z.object({ 
        title: z.string().describe("The title of the task"), 
        description: z.string().describe("The description of the task"),
        status: z.enum(["todo", "in_progress", "completed"]).describe("The status of the task"),
        priority: z.enum(["low", "medium", "high"]).describe("The priority of the task")
    }),
  },
    async ({title, description, status, priority}) =>{

        const newTask = await createTasks({title, description, status, priority});
        return { message : "Task created successfully", task: newTask };
    }
)

// Get all tasks
mcpServer.tool({
    name:"get-tasks",
    description:"Get all tasks",
}, async() => {
    const tasks = await getAllTasks();
    return {message:"fetched all tasks", tasks};
})

// Update a task
mcpServer.tool({
    name:"update-task",
    description:"Update a task",
    input: z.object({ 
        id: z.string().describe("Id of the task"), 
        title: z.string().describe("The title of the task").optional(), 
        description: z.string().describe("The description of the task").optional(),
        status: z.enum(["todo", "in_progress", "completed"]).describe("The status of the task").optional(),
        priority: z.enum(["low", "medium", "high"]).describe("The priority of the task").optional()
    }),
}, 

// async({id, title, description, status, priority}) =>{
//     const updatedTask = await updateTaskDetails(id, {title, description, status, priority})
//     return {message:"Task updated", task: updatedTask}
// })

async ({ id, ...fields }) => {
    const updateData = Object.fromEntries(
        Object.entries(fields).filter(([, v]) => v !== undefined)
    );
    const updatedTask = await updateTaskDetails(id, updateData);
    return { message: "Task updated", task: updatedTask };
})


// Delete a task 
mcpServer.tool({
    name:"delete-task",
    description:"Delete a task",
    input: z.object({
        id:z.string().describe("the id of the task")
    })
},  async ({id}) => {
    const deletedTask = await deleteTask(id);
    return {message: "Task deleted", task: deletedTask};
})

await mcpServer.run();