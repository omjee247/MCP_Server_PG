import { client, createTaskUsingMCP, deleteTaskUsingMCP, getAllTasksUsingMCP, updateTaskDetailsUsingMCP } from "./client.js";
import { createTasks, getAllTasks, updateTaskDetails } from "./services/task.js"
const main = async () => {

    // const task = await createTasks ({
    //     title:"title",
    //     description:"description",
    //     status: "todo",
    //     priority: "low"
    // })

    // const availableTask = await getAllTasks();
    // console.log("Available Task: ",availableTask);

    // const updatedTask = await updateTaskDetails("10672971-4edf-456d-93e5-d9514152ff98",{
    //     title: "Finance"
    // })

    // console.log("After update available task: ", updatedTask);

    // await createTaskUsingMCP();
    // await updateTaskDetailsUsingMCP("f2b7a111-7350-49a4-9902-9072aa3c066c","Business",);
    await deleteTaskUsingMCP('dc1a55b5-dd3d-4661-860b-3a82b67b2bcb')
    await getAllTasksUsingMCP();
}

await main();

await client.close();