# Core System Design Document

## 1. User Stories

1. As a user, I want to register an account so that I can access the platform.
2. As a user, I want to log in securely so that I can access my account.
3. As a user, I want to create a community so that people with similar interests can connect.
4. As a user, I want to view all available communities so that I can discover groups.
5. As a user, I want to search for communities by name so that I can find specific groups.
6. As a user, I want to join a community so that I can participate in its activities.
7. As a community administrator, I want to manage community information and members.
8. As a platform administrator, I want to manage users and communities to maintain the platform.

## 2. Roles

### Platform-Level Roles

- **Platform Admin:** Manages the entire platform, users, communities and system settings.
- **User:** Can register, log in, create communities and participate in communities.

### Community-Level Roles

- **Owner:** Creates a community and has full control over it.
- **Moderator:** Helps manage community activities, members and content.
- **Member:** Joins communities and participates in discussions.

## 3. Entities

### 1. User
- id: Unique identifier.
- name: User's full name.
- email: User's email address.
- password: Hashed password.
- createdAt: Account creation date.

### 2. Community
- id: Unique identifier.
- name: Community name.
- description: Community description.
- type: Community category or type.
- createdAt: Creation date.

### 3. Membership
- id: Unique identifier.
- userId: ID of the user.
- communityId: ID of the community.
- role: User's role in the community.
- joinedAt: Date the user joined.

### 4. Post
- id: Unique identifier.
- userId: ID of the author.
- communityId: ID of the community.
- title: Post title.
- content: Post content.
- createdAt: Creation date.

### 5. Comment
- id: Unique identifier.
- userId: ID of the author.
- postId: ID of the post.
- content: Comment text.
- createdAt: Creation date.

## 4. API

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/communities | Create a community |
| GET | /api/communities | Get all communities |
| GET | /api/communities?search=name | Search communities by name |
| GET | /api/communities/:id | Get a community by ID |
| POST | /api/users | Register a user |
| POST | /api/auth/login | Log in a user |
| POST | /api/communities/:id/join | Join a community |
| GET | /api/communities/:id/members | Get community members |
| POST | /api/communities/:id/posts | Create a post |
| POST | /api/posts/:id/comments | Add a comment |
