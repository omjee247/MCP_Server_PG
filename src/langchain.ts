import "dotenv/config"
import { MemorySaver } from "@langchain/langgraph";
import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent, HumanMessage } from "langchain";
import { randomUUID } from "node:crypto";
import {stdin as input, stdout as output} from "node:process";
import readline from "node:readline/promises";
const main = async () => {

    const adapter = new MCPAdapter({
        servers:{
            tasks:{
                url: "http://127.0.0.1:3000/mcp",
                transport:"http"
            }
        }
    });

    const prompt = readline.createInterface({input, output});

    try 
    {
        const tools = await adapter.listTools();

        const agent = createAgent({
            model:"groq:openai/gpt-oss-120b",
            tools,
            systemPrompt: "You are a helpful task management assistant",
            checkpointer: new MemorySaver()
        })

        const config = {
            configurable:{
                thread_id: randomUUID()
            }
        }

        let question = "Can you please help me?"

        while(question != "q")
        {
            const result = await agent.invoke({messages: [new HumanMessage(question)]}, config)
            const messages = result.messages as {text:string}[];
            console.log(messages.at(-1)?.text);
            question = ((await prompt.question("Please ask your question or type q to exit: \n")).trim());
        }
    }

    finally {
        prompt.close();
        await adapter.close();
    }
}

await main();
