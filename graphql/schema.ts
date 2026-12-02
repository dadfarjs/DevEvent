import gql from "graphql-tag";

export const typeDefs = gql`
  enum EventMode {
    online
    offline
    hybrid
  }

  type Event {
    id: ID!
    title: String!
    slug: String!
    description: String!
    overview: String
    image: String
    venue: String
    location: String
    date: String
    time: String
    mode: EventMode
    audience: String
    agenda: [String]
    organizer: String
    tags: [String]
    createdAt: String
    updatedAt: String
  }

  type Query {
    events: [Event!]!
    event(slug: String!): Event
    eventById(id: ID!): Event
  }

  input CreateEventInput {
    title: String!
    slug: String!
    description: String!
    overview: String!
    image: String!
    venue: String!
    location: String!
    date: String!
    time: String!
    mode: EventMode!
    audience: String!
    agenda: [String]!
    organizer: String!
    tags: [String!]!
    createdAt: String!
    updatedAt: String!
  }

  input UpdateEventInput {
    id: ID!
    title: String!
    description: String
    tags: [String]
  }

  type Mutation {
    createEvent(input: CreateEventInput!): Event!
    updateEvent(input: UpdateEventInput!): Event
    deleteEvent(id: ID!): Boolean!
  }
`;
// {
//     "query": "mutation { updateEvent(id: '6b0fc7ccebb62130809a957f', title: 'Node.js & Nest.js & API Design Summit', tags: ['Node.js', 'Nest.js']) {id title, tags }}"
// }
