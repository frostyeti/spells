type Inputs = {
  greeting?: string;
  language?: string;
};

export async function run() {
  const inputs = (globalThis as { inputs?: Inputs }).inputs ?? {};
  const greeting = inputs.greeting ?? Bun.env.INPUT_GREETING ?? "Hello";
  const language = inputs.language ?? Bun.env.INPUT_LANGUAGE ?? "bun";
  console.log(`${greeting} from ${language}`);
}
