# Add a skill

One small file, in your browser, and nothing to install.

1. **[Start a new file](https://github.com/flisk-sh/awesome-claude-skills/new/main?filename=listings%2FYOUR-LOGIN--my-skill.json&value=%7B%0A%20%20%22kind%22%3A%20%22skill%22%2C%0A%20%20%22id%22%3A%20%22my-skill%22%2C%0A%20%20%22name%22%3A%20%22my-skill%22%2C%0A%20%20%22tagline%22%3A%20%22What%20Claude%20learns%2C%20in%20one%20short%20sentence%22%2C%0A%20%20%22description%22%3A%20%22When%20Claude%20uses%20it%20and%20what%20a%20person%20gets%2C%20in%20one%20or%20two%20sentences.%22%2C%0A%20%20%22group%22%3A%20%22Agent%20skills%22%2C%0A%20%20%22category%22%3A%20%22Write%20code%22%2C%0A%20%20%22url%22%3A%20%22https%3A%2F%2Fgithub.com%2Fme%2Fmy-repository%2Fblob%2Fmain%2Fskills%2Fmy-skill%2FSKILL.md%22%2C%0A%20%20%22repo%22%3A%20%22me%2Fmy-repository%22%0A%7D%0A)**. GitHub asks to make your own copy of the repository: say yes.
2. Change the name of the file to `listings/<your GitHub login>--<id>.json`, all in small letters.
3. Fill in the fields, then press **Commit changes** and **Create pull request**.

```json
{
  "kind": "skill",
  "id": "my-skill",
  "name": "my-skill",
  "tagline": "What Claude learns, in one short sentence",
  "description": "When Claude uses it and what a person gets, in one or two sentences.",
  "group": "Agent skills",
  "category": "Write code",
  "url": "https://github.com/me/my-repository/blob/main/skills/my-skill/SKILL.md",
  "repo": "me/my-repository"
}
```

| Field | What to write |
| --- | --- |
| `id` | The same as in the name of the file: small letters, digits and hyphens |
| `name` | The name of the skill, as in its `SKILL.md` |
| `tagline` | What Claude learns, up to 120 characters |
| `category` | One that exists on [skills.flisk.si](https://skills.flisk.si/), such as `Review`, `Test` or `Security` |
| `url` | The address of its `SKILL.md` on GitHub |
| `repo` | Its repository, as `owner/name` |

A check confirms that the name of the file starts with your login and that the catalog still builds. After the merge, the skill is in the [README](../README.md) and on [skills.flisk.si](https://skills.flisk.si/).

An app goes to [awesome-claude-apps](https://github.com/flisk-sh/awesome-claude-apps), an agent to [awesome-claude-agents](https://github.com/flisk-sh/awesome-claude-agents), an MCP server to [awesome-mcp-servers](https://github.com/flisk-sh/awesome-mcp-servers), and a developer tool to the [DevEx Roadmap](https://github.com/flisk-sh/roadmap).
