# kwiki

## Overview

kwiki is a "knowledge wiki" management tool. It manages entries in a personalized knowledge base that can be structured by the user. All information is stored in records. Records can have custom properties (such as an array of strings for tags, a number for a time entry, dates and so on), and a body with additional text content.

A **record** is a single markdown file with YAML frontmatter (properties) and markdown body content.

For the Alpha build, this system will be a CLI tool that operates on Markdown files in the local filesystem.

## Architecture

The system should define clear contracts between layers depending on their concern (using typescript interfaces) so we can swap out implementations in future versions. Suggested starting point:

- API layer: the user-facing interface for interacting with the wiki. Alpha: a CLI tool. Future ideas: a REST API, etc.
- Core / controller layer: receives commands from the API, coordinates with the store to modify information. This layer should not know anything about, or care about, the specifics of the implementations of the other layers. This core code layer will be the application.
- Store layer: the layer that interacts with the data, performing CRUD operations. Alpha: reads and writes to the filesystem using markdown documents (as explained above). Future ideas: SQLite, other databases, external APIs and services like Notion
  - This layer is also responsible for storing and modifying the schema definition (we will explore the implementation for this later)

Possible future ideas:

- API middleware, Store middleware
- <explore more ideas>

### Properties

Property types should be first-class concerns with their own configuration that works with the schema and API. For instance a 'String' property type should automatically enable queries that sort alphanumerically.

### System-Managed Metadata

All records should have system-managed metadata: `id`, `type`, `createdAt`, `updatedAt`. These are managed by the system, not the user's schema.

### References

Records should be able to reference other records (e.g., a record of type `entry` might reference a record of type `project`). How this is modeled in the schema is TBD.

## Alpha Requirements

- All body content must be markdown-compatible. Properties will be stored as YAML frontmatter.
  - The only allowable exception to standard markdown syntax is Obsidian-compliant syntax such as `[[wikilinks]]`
- The CLI should provide helpful information about the available commands so it can be worked with by an LLM agent. (This will be the primary use case for this tool)
- Users should be able to modify the markdown files directly
- All records will be stored in markdown. Record properties will be entered as YAML frontmatter.
- The schema should be in a human-readable format that can be validated.
- The API layer should provide simple CRUD commands for:
  - getting many records of a type (paginated)
    - with filtering
  - getting a single record by id
  - updating a single record by id
  - updating many records
  - deleting a record
  - deleting many records

### CLI Output

LLMs are the primary user of the CLI. Output should be in JSON or other structured formats that are easily parsed by LLMs. Human-readable formats (such as tables) are not required unless they are also helpful for LLM consumption.

### Configuration

The tool should support a configuration file or convention for locating the schema and wiki directory (e.g., `kwiki.yaml` in the current directory or a `--config` flag).

### Record IDs

Record IDs should be human-readable and URL-safe (e.g., kebab-case). IDs are unique within a record type.

### Body Content

The markdown body is optional. A record may consist of only frontmatter properties.

## Notes

- While the system will be based on a schema, it should be resilient for failures when reading and parsing the files. Assume that any markdown file can be edited in a way that breaks syntax or removes information, and handle this gracefully.
  - When invalid documents are encountered, this information should be presented to the user in an actionable way - presenting the error in a structured manner. (Using something like Zod's error descriptions would be suitable)
- The plan should be broken up into small phases, each delivering a simple feature

## Initial to-dos

Set up local 'wiki' directory to dogfood the tool. We will use this as the task tracker, as well as documenting open questions, ideas to explore, and so on. It's OK if these files use properties that are not yet supported by the app - this will allow an LLM to query the files manually and help us to discover ways in which we want to work and ways in which the LLMs will be searching and processing the files, and use this to inform our plans and features. This will make the dogfood soft dogfood that we eventually bake into something structured.

## Questions to discuss

### Query Language

- GraphQL seems like a good candidate for core querying and schema definitions. What are its limitations?
- What are its limitations? For instance - I would like the tool to be able to perform arithmetic on number properties, and filter documents. For instance, I would like to ask my LLM "Tell me how many hours I logged on the Peanut People project in the last two weeks". This should filter time entry logs by the 'client' relationship: only where the client is Peanut People, entry between now and two weeks ago, then sum the number of hours.
  - Maybe the core layer should be responsible only for querying, and the CLI / API layer should be able to perform sums. However, this 'sum' functionality and other operations should be required of any API layer implementation. So we need to 'bake this in' somehow, somewhere.
- SQLite-compatible SQL could be an alternative. But, it might be difficult to parse SQL syntax against the filesystem. But, SQL can be written by LLMs to query the data in a much more flexible way... so maybe creating an in-memory SQL 'middleware' that syncs with the filesystem could be a good approach. It's a little more complicated than we need for the alpha, but it sets up some flexibility moving forward.

### API Design

- Since this will be used by LLMs, is it helpful to provide commands for specific functions like getting a record by ID, or getting a filtered list? Or would it suffice to only provide two functions: one to query for the schema, another to submit a query for a CRUD operation?
- Does providing the ability to submit an SQL query provide any security concerns?

### Schema Design

- Should the schema support optional vs required properties?
- Should properties have default values?
- How should the tool behave when the schema changes but existing records don't match?
- Should records of different types be stored in separate directories, or mixed?
