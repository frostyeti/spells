# Examples

These example spells are intended to be both documentation and test fixtures for Cast.

## Included examples

- `hello-world`: minimal composite spell
- `docker-simple`: docker spell with static args
- `docker-with-inputs`: docker spell that uses `INPUT_*` values
- `composite-with-inputs`: composite spell that passes parent inputs to child steps
- `bun-with-inputs`: bun spell that executes `main.ts`
- `deno-with-inputs`: deno spell that executes `main.ts`

## Using from a castfile

Remote (from this repo):

```yaml
tasks:
  hello:
    uses: spell:examples/hello-world@head

  docker-inputs:
    uses: spell:examples/docker-with-inputs@head
    with:
      message: Hello
      audience: Cast

  composite-inputs:
    uses: spell:examples/composite-with-inputs@head
    with:
      greeting: Hi
      target: Team

  bun-inputs:
    uses: spell:examples/bun-with-inputs@head
    with:
      greeting: Hello
      language: bun

  deno-inputs:
    uses: spell:examples/deno-with-inputs@head
    with:
      greeting: Hello
      runtime: deno
```

Local path (from a checkout of this repo):

```yaml
tasks:
  local-hello:
    uses: ./examples/hello-world/spell
```

## Input behavior

Cast exposes spell inputs as environment variables named `INPUT_<NAME>` (uppercased, `-` converted to `_`).
For JS runtime spells, Cast also injects the input map as `globalThis.inputs`.
