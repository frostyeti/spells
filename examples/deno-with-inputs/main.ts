type Inputs = {
  greeting?: string;
  runtime?: string;
};

export function run() {
  const inputs = (globalThis as { inputs?: Inputs }).inputs ?? {};
  const greeting = String(inputs.greeting ?? Deno.env.get("INPUT_GREETING") ?? "Hello");
  const runtime = String(inputs.runtime ?? Deno.env.get("INPUT_RUNTIME") ?? "deno");
  console.log(`${greeting} from ${runtime}`);
}
