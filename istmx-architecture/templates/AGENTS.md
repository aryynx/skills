# {project_name}: agent instructions

{one_sentence_project_purpose}

## Read first

- `project-overview.md`: what the product does and for whom
- `architecture.md`: stack, module boundaries, data model
- `progress.md`: current state and next steps

## Commands

- Install: `{install_command}`
- Run: `{dev_command}`
- Test: `{test_command}`
- Lint and type check: `{lint_command}`

## Conventions

- Stack: {stack_summary}
- Layout: {directory_conventions}
- Project specific rules: {project_rules}

## Working rules

- Read the surrounding code and follow its patterns before adding new ones.
- Ask when a requirement is unclear and a wrong guess would be costly.
- Keep each change to one purpose. Remove code that your change makes dead.
- Never commit secrets. Validate input at system boundaries.
- Ask before destructive or outward actions: deleting data, pushing, deploying.

## Done means

- The change does what was asked, and you ran it or its tests and saw the result.
- Lint and type checks pass.
- `progress.md` is updated.
