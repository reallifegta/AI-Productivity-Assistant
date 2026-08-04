import { createServerFn } from "@tanstack/react-start";
import { streamText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";
import { TOOL_SYSTEM_PROMPTS, type ToolKey } from "./ai-prompts.server";

const RunToolInput = z.object({
  tool: z.enum(["listing", "email", "meeting", "planner", "research"]),
  prompt: z.string().trim().min(1).max(12000),
});

export const runAiTool = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => RunToolInput.parse(input))
  .handler(async ({ data }) => {
    const key = process.env["LOVABLE_API_KEY"];
    if (!key) throw new Error("AI is not configured. Missing LOVABLE_API_KEY.");

    const gateway = createLovableAiGatewayProvider(key);
    const result = streamText({
      model: gateway("openai/gpt-5.6-sol"),
      system: TOOL_SYSTEM_PROMPTS[data.tool as ToolKey],
      prompt: data.prompt,
      providerOptions: { lovable: { reasoningEffort: "none" } },
    });

    return { text: await result.text };
  });
