\# ResolveDesk – Smart Support Ticket Management System



A full-stack MERN application designed to simplify support ticket management through a centralized dashboard. ResolveDesk allows users to create, track, search, update, and manage support tickets with real-time database integration.



\## Project Overview



Support requests can become difficult to organize and track when handled manually. ResolveDesk provides a simple web-based solution to manage support tickets efficiently, monitor ticket statuses, and access ticket information from a single interface.



This project was developed as a practical full-stack application to demonstrate frontend development, backend API design, database integration, CRUD operations, and application testing.



\## Key Features



\- \*\*Create Tickets:\*\* Add new support tickets with relevant details.

\- \*\*View Tickets:\*\* Display and manage existing support requests.

\- \*\*Update Tickets:\*\* Edit ticket information and update status.

\- \*\*Delete Tickets:\*\* Remove tickets when no longer required.

\- \*\*Search \& Filter:\*\* Find tickets quickly using available search and filtering options.

\- \*\*Dashboard:\*\* View ticket statistics and get an overview of ticket activity.

\- \*\*Database Integration:\*\* Store and retrieve ticket information using MongoDB.

\- \*\*REST API:\*\* Connect the React frontend with the Express backend.

\- \*\*Responsive Interface:\*\* Simple and user-friendly application interface.



\## Technology Stack



| Technology | Purpose |

|---|---|

| React.js | Frontend UI development |

| Vite | Frontend development and build tool |

| Node.js | Backend runtime |

| Express.js | REST API development |

| MongoDB | Database |

| Mongoose | MongoDB object modeling |

| JavaScript | Application logic |

| CSS | UI styling |



\## Application Architecture



```text

ResolveDesk

│

├── Client (React + Vite)

│   ├── User Interface

│   ├── Ticket Management

│   ├── Search \& Filtering

│   └── Dashboard

│

└── Server (Node.js + Express)

&#x20;   ├── REST API Routes

&#x20;   ├── Ticket Model

&#x20;   ├── Request Handling

&#x20;   └── MongoDB Integration

```



The frontend communicates with the backend through HTTP API requests. The backend processes requests, interacts with MongoDB through Mongoose, and returns responses to the client.



\## Project Structure



```text

ResolveDesk/

├── client/

│   ├── public/

│   ├── src/

│   │   ├── assets/

│   │   ├── App.jsx

│   │   ├── App.css

│   │   ├── index.css

│   │   └── main.jsx

│   ├── package.json

│   └── vite.config.js

│

├── server/

│   ├── models/

│   │   └── Ticket.js

│   ├── routes/

│   │   └── tickets.js

│   ├── server.js

│   └── package.json

│

├── .gitignore

└── README.md

```



\## Installation \& Setup



\### Prerequisites



\- Node.js and npm

\- MongoDB Atlas account or local MongoDB instance

\- Git



\### 1. Clone the Repository



```bash

git clone https://github.com/shreyaneerati/ResolveDesk-Smart-Support-Ticket-System.git

cd ResolveDesk-Smart-Support-Ticket-System

```



\### 2. Configure Backend



```bash

cd server

npm install

```



Create a `.env` file inside the `server` directory:



```env

MONGO\_URI=your\_mongodb\_connection\_string

PORT=5000

```



Start the backend:



```bash

npm start

```



Backend runs at:



`http://localhost:5000`



\### 3. Configure Frontend



Open another terminal:



```bash

cd client

npm install

npm run dev

```



Open the local frontend URL shown in the terminal, usually:



`http://localhost:5173`



\## Testing \& Validation



The application was manually tested for its primary workflows, including:



\- Creating and retrieving support tickets

\- Updating ticket details and status

\- Deleting tickets

\- Searching and filtering ticket records

\- Verifying backend API responses

\- Checking MongoDB connectivity

\- Running the frontend and backend locally



\## AI-Assisted Development – Code0



Code0, a VS Code AI development extension, was used as a development assistant during the project.



\### Development Activities



1\. \*\*Frontend Development:\*\* Used Code0 to assist with React component development and UI implementation. Reviewed and tested the generated changes in the application.

2\. \*\*Backend API Development:\*\* Used AI assistance while implementing Express routes and ticket management operations. Verified API behavior through local testing.

3\. \*\*Database Integration:\*\* Used AI assistance to understand and implement MongoDB and Mongoose integration. Independently verified database connectivity and ticket persistence.

4\. \*\*Debugging \& Error Resolution:\*\* Used Code0 to assist in identifying development issues. Tested the application after making corrections.

5\. \*\*Code Understanding \& Refinement:\*\* Used AI assistance to review application logic and improve code readability while ensuring the implementation could be understood and explained.



AI tools were used as development aids. Application behavior, API responses, and database operations were independently verified through local execution and manual testing.



\## Limitations



\- The application currently focuses on core support ticket management functionality.

\- Authentication and role-based access control are not included in the current version.

\- The application is designed as a demonstration project and can be extended with additional enterprise-level features.



\## Future Enhancements



\- User authentication and authorization

\- Role-based ticket assignment

\- Ticket priority and deadline management

\- Email notifications

\- Advanced analytics and reporting

\- Cloud deployment



\## Author



\*\*Shreya Neerati\*\*



GitHub: \[shreyaneerati](https://github.com/shreyaneerati)



\## Repository



\[ResolveDesk – Smart Support Ticket Management System](https://github.com/shreyaneerati/ResolveDesk-Smart-Support-Ticket-System)



