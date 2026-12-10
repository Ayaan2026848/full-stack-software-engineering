# Community Core - Design

## User Stories

- As a resident, I want to browse available communities so I can discover spaces relevant to me.
- As a resident, I want to search communities by name so I can quickly find a specific group or estate.
- As a resident, I want to view a single community's details by ID so I can read its description and type before joining.
- As a member, I want to create a new community so I can start a space around a shared interest or initiative.
- As a member, I want to join and leave communities so my memberships stay accurate.
- As a moderator or admin, I want to manage community details, posts, members, and comments so the community stays safe and well-organized.

## Roles

| Level | Role | Can do |
| :--- | :--- | :--- |
| Platform | Member / User | Browse communities, search by name, view community details, create communities, join/leave communities, and create posts or comments |
| Platform | Admin | Oversee all communities, moderate content/members across the platform, and manage system settings or users |
| Community | Member | Read community content, participate in discussions, and post/comment within joined communities |
| Community | Moderator / Owner | Edit community details, manage member roles/access, and moderate posts and comments in the community |

## Entities

### User
- `id`, `email`, `passwordHash`, `displayName`, `role`, `profile` (`bio`, `location`, `skills[]`), `createdAt`

### Community
- `id`, `name`, `description`, `type`, `createdAt`

### Membership
- `id`, `userId`, `communityId`, `role`, `joinedAt`

### Post
- `id`, `communityId`, `authorId`, `title`, `content`, `createdAt`

### Comment
- `id`, `postId`, `authorId`, `body`, `createdAt`

## API

| Method | URL | Purpose | Who can call it |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | List communities (optional `?search=` filter by name) | Member / User, Admin |
| `GET` | `/api/communities/:id` | Get a single community by ID (`404` if not found) | Member / User, Admin |
| `POST` | `/api/communities` | Create a new community (`201 Created`) | Member / User, Admin |
