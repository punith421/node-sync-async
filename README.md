# Node.js Sync vs Async

A beginner-friendly Node.js project demonstrating the difference between synchronous and asynchronous file operations using the Node.js File System module.

## What is Synchronous?

Synchronous means Node.js waits for one operation to finish before moving to the next operation.

Example:

Read File 1  
↓  
Wait  
↓  
Read File 2  
↓  
Wait  
↓  
Read File 3

## What is Asynchronous?

Asynchronous means Node.js starts an operation and does not wait for it to finish. It can continue doing other work.

Example:

Start File 1  
Start File 2  
Start File 3  
↓  
Files finish  
↓  
Handle the results

## What This Project Does

The project:

- Reads 3 text files synchronously
- Reads 3 text files asynchronously
- Measures the time taken
- Shows when all asynchronous operations are finished

## How to Run

Make sure Node.js is installed.

Run:

```bash
node app.js