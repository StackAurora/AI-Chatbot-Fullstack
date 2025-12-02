In order to build a working full-stack application, there are so many moving parts to think about. And you'll need to make many decisions that will be critical to the success of your app.

For example, what language will you use and what platform will you deploy on? Are you going to deploy a containerised software on a server, or make use of serverless functions to handle the backend? Do you plan to use third-party APIs to handle complex parts of your application, like authentication or payments? Where do you store the data?

In addition to all this, you'll also need to think about the user interface, design and usability of your application, and much more.

This is why complex large applications require a multifunctional development team collaborating to build the app.

One of the best ways to learn how to develop full stack applications is to build projects that cover the end-to-end development process. You'll go through designing the architecture, developing the API services, developing the user interface, and finally deploying your application.

So this tutorial will take you through the process of building an AI chatbot to help you learn these concepts in depth.

Some of the topics we will cover include:

- How to build APIs with Python, FastAPI, and WebSockets
- How to build real-time systems with Redis
- How to build a chat User Interface with React

**Important Note:**
This is an intermediate full stack software development project that requires some basic Python and JavaScript knowledge.

I've carefully divided the project into sections to ensure that you can easily select the phase that is important to you in case you do not wish to code the full application.

You can download the full repository on [My Github here](https://github.com/stephensanwo/fullstack-ai-chatbot).

## Table of Contents

### Section 1

- [Application Architecture](#application-architecture)
- [How to Set Up the Development Environment](#how-to-set-up-the-development-environment)

### Section 2

- [How to Build a Chat Server with Python, FastAPI, and WebSockets](#how-to-build-a-chat-server-with-python-fastapi-and-websockets)
  - [How to Set Up the Python Environment](#how-to-set-up-the-python-environment)
  - [FastAPI Server Setup](#fastapi-server-setup)
  - [How to Add Routes to the API](#how-to-add-routes-to-the-api)
  - [How to Generate a Chat Session Token with UUID](#how-to-generate-a-chat-session-token-with-uuid)
  - [How to Test the API with Postman](#how-to-test-the-api-with-postman)
  - [Websockets and Connection Manager](#websockets-and-connection-manager)
  - [Dependency Injection in FastAPI](#dependency-injection-in-fastapi)

### Section 3

- [How to build Real-Time Systems with Redis](#how-to-build-real-time-systems-with-redis)
  - [Redis and Distributed Messaging Queues](#redis-and-distributed-messaging-queues)
  - [How to Connect to a Redis Cluster in Python with a Redis Client](#how-to-connect-to-a-redis-cluster-in-python-with-a-redis-client)
  - [How to Work with Redis Streams](#how-to-work-with-redis-streams)
  - [How to Model the Chat Data](#how-to-model-the-chat-data)
  - [How to Work with Redis JSON](#how-to-work-with-redis-json)
  - [How to Update the Token Dependency](#how-to-update-the-token-dependency)

### Section 4

- [How to Add Intelligence to Chatbots with AI models](#how-to-add-intelligence-to-chatbots-with-ai-models)
  - [How to Get Started with Huggingface](#how-to-get-started-with-huggingface)
  - [How to Interact with the Language Model](#how-to-interact-with-the-language-model)
  - [How to Simulate Short-term Memory for the AI Model](#how-to-simulate-short-term-memory-for-the-ai-model)
  - [Stream Consumer and Real-timeDdata Pull from the Message Queue](#stream-consumer-and-real-time-data-pull-from-the-message-queue)
  - [How to Update the Chat Client with the AI Response](#how-to-update-the-chat-client-with-the-ai-response)
  - [Refresh Token](#refresh-token)
  - [How to Test the Chat with Multiple Clients in Postman](#how-to-test-the-chat-with-multiple-clients-in-postman)

## Application Architecture <a name="application-architecture"></a>

Sketching out a solution architecture gives you a high-level overview of your application, the tools you intend to use, and how the components will communicate with each other.

I have drawn up a simple architecture below using [draw.io](http://draw.io):

Let's go over the various parts of the architecture in more detail:

### Client/User Interface

We will use React version 18 to build the user interface. The Chat UI will communicate with the backend via WebSockets.

### GPT-J-6B and Huggingface Inference API

GPT-J-6B is a generative language model which was trained with 6 Billion parameters and performs closely with OpenAI's GPT-3 on some tasks.

I have chosen to use GPT-J-6B because it is an open-source model and doesn’t require paid tokens for simple use cases.

Huggingface also provides us with an on-demand API to connect with this model pretty much free of charge. You can read more about [GPT-J-6B](https://huggingface.co/EleutherAI/gpt-j-6B?text=My+name+is+Teven+and+I+am) and [Hugging Face Inference API](https://huggingface.co/inference-api).

### Redis

When we send prompts to GPT, we need a way to store the prompts and easily retrieve the response. We will use Redis JSON to store the chat data and also use Redis Streams for handling the real-time communication with the huggingface inference API.

Redis is an in-memory key-value store that enables super-fast fetching and storing of JSON-like data. For this tutorial, we will use a managed free Redis storage provided by [Redis Enterprise](https://redis.info/3NBGJRT) for testing purposes.

### Web Sockets and the Chat API

To send messages between the client and server in real-time, we need to open a socket connection. This is because an HTTP connection will not be sufficient to ensure real-time bi-directional communication between the client and the server.

We will be using FastAPI for the chat server, as it provides a fast and modern Python server for our use. [Check out the FastAPI documentation](https://fastapi.tiangolo.com/advanced/websockets/?h=web)) to learn more about WebSockets.

## How to Set Up the Development Environment <a name="how-to-set-up-the-development-environment"></a>

You can use your desired OS to build this app – I am currently using MacOS, and Visual Studio Code. Just make sure you have Python and NodeJs installed.

To set up the project structure, create a folder named`fullstack-ai-chatbot`. Then create two folders within the project called `client` and `server`. The server will hold the code for the backend, while the client will hold the code for the frontend.

