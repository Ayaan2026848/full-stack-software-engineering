# Core Design Document

## 1. User Stories
1. **Browse Communities:** As a user, I want to view a list of communities so I can discover groups to join.
2. **Search Communities:** As a user, I want to search communities by name so I can quickly find relevant topics.
3. **View Community Details:** As a user, I want to view a single community's details by ID so I can decide whether to participate.
4. **Create a Community:** As an authenticated user or member, I want to create a new community with a name, description, and type so I can start a space around a shared topic.
5. **Manage Membership:** As a user, I want to join and leave communities so my active memberships stay up to date.
6. **Moderate Content & Members:** As a community moderator or admin, I want to update community settings and manage posts or members so the space stays safe and on-topic.

## 2. Roles
* **Platform Level:**
  * **Member / User:** Can browse public communities, view details, create communities (subject to rules), join/leave groups, and create posts/comments.
  * **Admin:** Has platform-wide oversight, can inspect or moderate any community, and can manage system-level settings or users.
* **Community Level:**
  * **Member:** Standard participant in the community who can read and contribute content.
  * **Moderator / Owner:** Manages community details, member roles, and content moderation within that specific community.

## 3. Entities
1. **User:** `id`, `name`, `email`, `role`, `createdAt`
2. **Community:** `id`, `name`, `description`, `type`, `createdAt`
3. **Membership:** `id`, `userId`, `communityId`, `role`, `joinedAt`
4. **Post:** `id`, `communityId`, `authorId`, `title`, `content`, `createdAt`
5. **Comment:** `id`, `postId`, `authorId`, `body`, `createdAt`

## 4. API Endpoints

| Method | Path | Description | Query / Params / Body | Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | List communities (optionally filtered by name) | `?search=<string>` (optional) | `200 OK` — array of `Community` |
| `GET` | `/api/communities/:id` | Get a single community by ID | `:id` path param | `200 OK` — `Community`, or `404 Not Found` |
| `POST` | `/api/communities` | Create a new community | Body: `{ name, description, type }` | `201 Created` — created `Community` |
